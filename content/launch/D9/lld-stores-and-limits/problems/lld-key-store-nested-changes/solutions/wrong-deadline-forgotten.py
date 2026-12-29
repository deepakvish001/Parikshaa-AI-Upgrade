class Clock:
    def now(self):
        raise NotImplementedError


class Store:
    def __init__(self, clock):
        self._clock = clock
        self._entries = {}  # key -> (value, deadline or None)
        self._open = []  # for each open transaction: key -> the entry before it

    def set(self, key, value):
        self._change(key, (value, None))

    def set_for(self, key, value, seconds):
        self._change(key, (value, self._clock.now() + seconds))

    def get(self, key):
        return self._entries[key][0] if self._is_there(key) else ""

    def remove(self, key):
        there = self._is_there(key)
        if there:
            self._change(key, None)
        return there

    def keys(self):
        return sorted(key for key in self._entries if self._is_there(key))

    def begin(self):
        self._open.append({})

    def commit(self):
        if not self._open:
            return False
        notes = self._open.pop()
        if self._open:
            for key, before in notes.items():
                self._open[-1].setdefault(key, before)
        return True

    def rollback(self):
        if not self._open:
            return False
        for key, before in self._open.pop().items():
            self._put(key, before and (before[0], None))
        return True

    def _is_there(self, key):
        if key not in self._entries:
            return False
        deadline = self._entries[key][1]
        return deadline is None or self._clock.now() < deadline

    def _change(self, key, entry):
        if self._open:
            self._open[-1].setdefault(key, self._entries.get(key))
        self._put(key, entry)

    def _put(self, key, entry):
        if entry is None:
            self._entries.pop(key, None)
        else:
            self._entries[key] = entry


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
