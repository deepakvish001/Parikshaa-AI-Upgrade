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
        pass  # TODO

    def apply(self, store):
        return False

    def undo(self, store):
        pass


class Take(Change):
    def __init__(self, key, amount):
        pass

    def apply(self, store):
        return False

    def undo(self, store):
        pass


class Transaction:
    def __init__(self, store):
        pass

    def add(self, change):
        return False

    def commit(self):
        return False

    def rollback(self):
        return False

    def state(self):
        return ""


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
