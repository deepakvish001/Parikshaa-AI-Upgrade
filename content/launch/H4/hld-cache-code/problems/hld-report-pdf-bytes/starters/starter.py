class PdfShelf:
    def __init__(self, budget):
        # TODO: the budget, the PDFs, and the bytes in use
        pass

    def get(self, name):
        return None

    def put(self, name, size, copy):
        return []

    def used(self):
        return 0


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
