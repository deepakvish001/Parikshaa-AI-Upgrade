class Store:
    def open(self, name):
        raise NotImplementedError

    def next(self, handle):
        raise NotImplementedError

    def close(self, handle):
        raise NotImplementedError


class SafeReader:
    def __init__(self, store):
        self._store = store

    def each(self, name, task):
        handle = self._store.open(name)
        if handle == 0:
            return False
        lines = []
        line = self._store.next(handle)
        while line is not None:
            lines.append(line)
            line = self._store.next(handle)
        self._store.close(handle)
        for line in lines:
            if not task(line):
                break
        return True

    def count(self, name):
        lines = []
        found = self.each(name, lambda line: lines.append(line) or True)
        return len(lines) if found else -1

    def first(self, name, n):
        lines = []

        def take(line):
            lines.append(line)
            return len(lines) < n

        self.each(name, take)
        return lines


# ---- The program around your classes. ----
class PrintedStore(Store):
    def __init__(self):
        self.files, self.opened, self.last, self.reads = {}, {}, 0, 0

    def open(self, name):
        if name not in self.files:
            print("missing", name)
            return 0
        print("open", name)
        self.last += 1
        self.opened[self.last] = [name, 0]
        return self.last

    def next(self, handle):
        self.reads += 1
        if handle not in self.opened:
            print("misuse")
            return None
        name, at = self.opened[handle]
        self.opened[handle][1] += 1
        return self.files[name][at] if at < len(self.files[name]) else None

    def close(self, handle):
        if handle not in self.opened:
            print("misuse")
        else:
            print("close", self.opened.pop(handle)[0])


def find(reader, name, word):
    seen = []
    reader.each(name, lambda line: seen.append(line) or line != word)
    return len(seen) if seen and seen[-1] == word else 0


def check(reader, name, word):
    def task(line):
        if line == word:
            raise ValueError(line)
        return True

    try:
        return "clean" if reader.each(name, task) else "no file"
    except ValueError as error:
        return f"error {error}"


def pairs(reader, a, b):
    equal = []

    def outer(x):
        reader.each(b, lambda y: equal.append(x == y) or True)
        return True

    reader.each(a, outer)
    return sum(equal)


def main():
    store = PrintedStore()
    reader = SafeReader(store)
    for _ in range(int(input())):
        kind, *a = input().split()
        if kind == "file":
            store.files[a[0]] = a[1:]
        elif kind == "count":
            print(reader.count(a[0]))
        elif kind == "first":
            print(" ".join(reader.first(a[0], int(a[1]))) or "-")
        elif kind == "find":
            print(find(reader, a[0], a[1]))
        elif kind == "check":
            print(check(reader, a[0], a[1]))
        elif kind == "pairs":
            print(pairs(reader, a[0], a[1]))
        else:
            print(f"reads {store.reads} open {len(store.opened)}")


main()
