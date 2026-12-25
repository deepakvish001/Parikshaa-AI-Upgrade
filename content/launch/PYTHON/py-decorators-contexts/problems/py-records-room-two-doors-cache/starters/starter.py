import functools
import sys
from collections import OrderedDict


def allow(*roles):
    # TODO: return a decorator
    def decorate(func):
        return func
    return decorate
def keep(size):
    # TODO: return a decorator that also gives the function a cache_info()
    def decorate(func):
        return func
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
