class PdfShelf:
    def __init__(self, budget):
        self.budget = budget
        self.bytes = 0
        self.kept = {}  # name: (size, copy), the oldest use first

    def get(self, name):
        if name not in self.kept:
            return None
        self.kept[name] = self.kept.pop(name)
        return self.kept[name][1]

    def put(self, name, size, copy):
        if name in self.kept:
            self.remove(name)
        evicted = []
        while self.kept and self.bytes + size > self.budget:
            oldest = next(iter(self.kept))
            self.remove(oldest)
            evicted.append(oldest)
        if size <= self.budget:
            self.kept[name] = (size, copy)
            self.bytes += size
        return evicted

    def remove(self, name):
        """The only way out, so the sum of bytes always fits what is there."""
        self.bytes -= self.kept.pop(name)[0]

    def used(self):
        return self.bytes


# ---- The program around your class. ----
def main():
    q = int(input())
    shelf = PdfShelf(int(input()))
    for _ in range(q - 1):
        kind, *rest = input().split()
        if kind == "put":
            name, size, copy = rest
            print("evicted", *(shelf.put(name, int(size), copy) or ["nobody"]))
        elif kind == "get":
            copy = shelf.get(rest[0])
            print("miss" if copy is None else copy)
        else:
            print(shelf.used())


main()
