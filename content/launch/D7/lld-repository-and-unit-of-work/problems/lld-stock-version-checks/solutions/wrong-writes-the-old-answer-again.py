class Snapshot:
    def __init__(self, name, amount, version):
        self.name, self.amount, self.version = name, amount, version


class Store:
    def add(self, name, amount):
        raise NotImplementedError

    def read(self, name):
        raise NotImplementedError

    def write(self, snapshot, amount):
        raise NotImplementedError


class Step:
    def next(self, amount):
        raise NotImplementedError


class StockStore(Store):
    def __init__(self):
        self._items = {}

    def add(self, name, amount):
        if name in self._items:
            return False
        self._items[name] = Snapshot(name, amount, 1)
        return True

    def read(self, name):
        return self._items.get(name)

    def write(self, snapshot, amount):
        now = self._items.get(snapshot.name)
        if now is None or now.version != snapshot.version:
            return False
        self._items[now.name] = Snapshot(now.name, amount, now.version + 1)
        return True


class StockEditor:
    def __init__(self, store, tries):
        self._store = store
        self._tries = tries

    def change(self, name, step):
        amount = None
        for _ in range(self._tries):
            seen = self._store.read(name)
            if seen is None:
                return "missing"
            if amount is None:
                amount = step.next(seen.amount)
            if amount < 0:
                return "refused"
            if self._store.write(seen, amount):
                return "done"
        return "conflict"


# ---- The program around your classes. ----
class BusyStore(Store):
    def __init__(self, inner):
        self.inner = inner
        self.reads = self.writes = self.busy = self.left = 0

    def add(self, name, amount):
        return self.inner.add(name, amount)

    def read(self, name):
        self.reads += 1
        return self.inner.read(name)

    def write(self, snapshot, amount):
        self.writes += 1
        if self.busy > 0:
            self.busy -= 1
            self.inner.write(self.inner.read(snapshot.name), self.left)
        return self.inner.write(snapshot, amount)


class Take(Step):
    def __init__(self, count):
        self.count = count

    def next(self, amount):
        return amount - self.count if amount >= self.count else -1


class Double(Step):
    def next(self, amount):
        return amount * 2 if amount * 2 <= 1000000 else -1


def main():
    store = StockStore()
    busy = BusyStore(store)
    editor = StockEditor(busy, 3)
    kept = {}
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "add":
            print("added" if store.add(a[0], int(a[1])) else "exists")
        elif name in ("show", "open"):
            seen = store.read(a[-1])
            if name == "open":
                kept[a[0]] = seen
            print(f"{seen.amount} {seen.version}" if seen else "none")
        elif name == "save":
            seen = kept.get(a[0])
            if seen is None:
                print("nothing")
            else:
                print("saved" if store.write(seen, int(a[1])) else "conflict")
        elif name == "busy":
            busy.busy, busy.left = int(a[0]), int(a[1])
        elif name == "tries":
            editor = StockEditor(busy, int(a[0]))
        elif name == "take":
            print(editor.change(a[0], Take(int(a[1]))))
        elif name == "double":
            print(editor.change(a[0], Double()))
        else:
            print(busy.reads, busy.writes)


main()
