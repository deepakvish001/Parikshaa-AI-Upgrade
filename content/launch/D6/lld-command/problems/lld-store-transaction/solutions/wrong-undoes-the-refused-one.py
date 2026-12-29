class Store:
    def __init__(self):
        self._values = {}

    def has(self, key):
        return key in self._values

    def get(self, key):
        return self._values.get(key, 0)

    def set(self, key, value):
        self._values[key] = value

    def remove(self, key):
        self._values.pop(key, None)


class Change:
    def apply(self, store):
        raise NotImplementedError

    def undo(self, store):
        raise NotImplementedError


class Put(Change):
    def __init__(self, key, value):
        self._key, self._value = key, value
        self._was_there, self._old = False, 0

    def apply(self, store):
        self._was_there, self._old = store.has(self._key), store.get(self._key)
        store.set(self._key, self._value)
        return True

    def undo(self, store):
        if self._was_there:
            store.set(self._key, self._old)
        else:
            store.remove(self._key)


class Take(Change):
    def __init__(self, key, amount):
        self._key, self._amount = key, amount

    def apply(self, store):
        if not store.has(self._key) or store.get(self._key) < self._amount:
            return False
        store.set(self._key, store.get(self._key) - self._amount)
        return True

    def undo(self, store):
        store.set(self._key, store.get(self._key) + self._amount)


class Transaction:
    def __init__(self, store):
        self._store = store
        self._queue = []
        self._state = "open"

    def add(self, change):
        if self._state != "open":
            return False
        self._queue.append(change)
        return True

    def commit(self):
        if self._state != "open":
            return False
        made = []
        for change in self._queue:
            if not change.apply(self._store):
                for past in reversed(made + [change]):
                    past.undo(self._store)
                self._state = "failed"
                return False
            made.append(change)
        self._state = "committed"
        return True

    def rollback(self):
        if self._state != "open":
            return False
        self._queue = []
        self._state = "cancelled"
        return True

    def state(self):
        return self._state


# ---- The program around your classes. ----
diary = []


class Note(Change):
    def __init__(self, word, ok):
        self.word, self.ok = word, ok

    def apply(self, store):
        diary.append(self.word if self.ok else "no-" + self.word)
        return self.ok

    def undo(self, store):
        diary.append("back-" + self.word)


def main():
    store = Store()
    open_ones = {t: Transaction(store) for t in "abc"}
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "get":
            print(store.get(a[0]) if store.has(a[0]) else "none")
        elif name == "diary":
            print(" ".join(diary) or "-")
            diary.clear()
        elif name == "begin":
            open_ones[a[0]] = Transaction(store)
        elif name == "state":
            print(open_ones[a[0]].state())
        elif name == "commit":
            print("yes" if open_ones[a[0]].commit() else "no")
        elif name == "rollback":
            print("yes" if open_ones[a[0]].rollback() else "no")
        else:
            if name == "put":
                change = Put(a[1], int(a[2]))
            elif name == "take":
                change = Take(a[1], int(a[2]))
            else:
                change = Note(a[1], a[2] == "yes")
            print("queued" if open_ones[a[0]].add(change) else "closed")


main()
