import functools
import sys
from collections import OrderedDict


def allow(*roles):
    def decorate(func):
        @functools.wraps(func)
        def wrapper(role, *args):
            if role not in roles:
                raise PermissionError(role)
            return func(role, *args)

        return wrapper

    return decorate


def keep(size):
    def decorate(func):
        store = OrderedDict()
        tally = [0, 0]

        @functools.wraps(func)
        def wrapper(role, *args):
            key = args + (role,)
            if key in store:
                tally[0] += 1
                store.move_to_end(key)
                return store[key]
            tally[1] += 1
            value = func(role, *args)
            store[key] = value
            if len(store) > size:
                store.popitem(last=False)
            return value

        wrapper.cache_info = lambda: (tally[0], tally[1], [key[0] for key in store])
        return wrapper

    return decorate


def main():
    data = sys.stdin.read().split()
    size, q = int(data[0]), int(data[1])
    versions = {}

    def open_file(role, patient):
        return patient + ":v" + str(versions.get(patient, 0))

    staff = allow("doctor", "nurse")
    doors = {
        "front": staff(keep(size)(open_file)),
        "back": keep(size)(staff(open_file)),
    }
    pos = 2
    for _ in range(q):
        op = data[pos]
        if op == "edit":
            patient = data[pos + 1]
            versions[patient] = versions.get(patient, 0) + 1
            pos += 2
        elif op == "info":
            door = doors[data[pos + 1]]
            hits, misses, names = door.cache_info()
            ends = names[0] + " " + names[-1] if names else "-"
            print(door.__name__, hits, misses, len(names), ends)
            pos += 2
        else:
            role, patient = data[pos + 1], data[pos + 2]
            pos += 3
            try:
                print(doors[op](role, patient))
            except PermissionError:
                print("denied")


main()
