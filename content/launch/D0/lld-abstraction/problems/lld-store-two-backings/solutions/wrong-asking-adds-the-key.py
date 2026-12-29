class Store:
    def put(self, key, value):
        raise NotImplementedError

    def get(self, key, fallback):
        raise NotImplementedError

    def remove(self, key):
        raise NotImplementedError

    def keys(self):
        raise NotImplementedError


class LineFile:
    def __init__(self):
        self._lines = []

    def append(self, line):
        self._lines.append(line)

    def lines(self):
        return list(self._lines)


class MemoryStore(Store):
    def __init__(self):
        self._values = {}

    def put(self, key, value):
        new = key not in self._values
        self._values[key] = value
        return new

    def get(self, key, fallback):
        return self._values.setdefault(key, fallback)

    def remove(self, key):
        return self._values.pop(key, None) is not None

    def keys(self):
        return sorted(self._values)


class FileStore(Store):
    def __init__(self, file):
        self._file = file
        self._now = MemoryStore()
        for line in file.lines():
            what, key, *value = line.split(" ")
            if what == "put":
                self._now.put(key, value[0])
            else:
                self._now.remove(key)

    def put(self, key, value):
        self._file.append(f"put {key} {value}")
        return self._now.put(key, value)

    def get(self, key, fallback):
        return self._now.get(key, fallback)

    def remove(self, key):
        there = self._now.remove(key)
        if there:
            self._file.append(f"drop {key}")
        return there

    def keys(self):
        return self._now.keys()


# ---- The program around your classes. ----
def ask(store, name, a):
    if name == "put":
        return str(store.put(a[0], a[1])).lower()
    if name == "get":
        return store.get(a[0], a[1])
    if name == "remove":
        return str(store.remove(a[0])).lower()
    keys = store.keys()
    text = " ".join(keys) or "-"
    keys.clear()
    return text


def main():
    file = LineFile()
    memory, filed = MemoryStore(), FileStore(file)
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "open":
            filed = FileStore(file)
        elif name == "file":
            lines = file.lines()
            print(len(lines), lines[-1] if lines else "-")
        else:
            x, y = ask(memory, name, a), ask(filed, name, a)
            print(x if x == y else f"memory: {x} file: {y}")


main()
