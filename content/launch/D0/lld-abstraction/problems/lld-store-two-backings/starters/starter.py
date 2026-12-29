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
    def put(self, key, value):
        return False  # TODO

    def get(self, key, fallback):
        return ""

    def remove(self, key):
        return False

    def keys(self):
        return []


class FileStore(Store):
    def __init__(self, file):
        pass

    def put(self, key, value):
        return False

    def get(self, key, fallback):
        return ""

    def remove(self, key):
        return False

    def keys(self):
        return []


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
