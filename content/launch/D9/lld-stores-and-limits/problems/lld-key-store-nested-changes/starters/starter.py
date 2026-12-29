class Clock:
    def now(self):
        raise NotImplementedError


class Store:
    def __init__(self, clock):
        pass  # TODO

    def set(self, key, value):
        pass

    def set_for(self, key, value, seconds):
        pass

    def get(self, key):
        return ""

    def remove(self, key):
        return False

    def keys(self):
        return []

    def begin(self):
        pass

    def commit(self):
        return False

    def rollback(self):
        return False


# ---- The program around your classes. ----
class HandClock(Clock):
    def __init__(self):
        self.time = 0

    def now(self):
        return self.time


def main():
    clock = HandClock()
    stores = {"a": Store(clock), "b": Store(clock)}
    for _ in range(int(input())):
        who, what, *rest = input().split()
        if who == "tick":
            clock.time += int(what)
            continue
        store = stores[who]
        if what == "set":
            store.set(rest[0], rest[1])
        elif what == "setfor":
            store.set_for(rest[0], rest[2], int(rest[1]))
        elif what == "get":
            print(store.get(rest[0]) or "none")
        elif what == "keys":
            keys = store.keys()
            print(" ".join(keys) or "-")
            keys.clear()
        elif what == "begin":
            store.begin()
        else:
            if what == "remove":
                done = store.remove(rest[0])
            else:
                done = store.commit() if what == "commit" else store.rollback()
            print("yes" if done else "no")


main()
