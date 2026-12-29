class Shelves:
    def __init__(self, nodes, w, r):
        # TODO: keep what you need
        pass

    def write(self, book, version, shelf):
        return False

    def read(self, book, start):
        return None


# ---- The program around your class. ----
class Node:
    calls = 0

    def __init__(self):
        self.up, self.copies = True, {}

    def put(self, book, version, shelf):
        Node.calls += 1
        if self.up:
            self.copies[book] = (version, shelf)
        return self.up

    def get(self, book):
        Node.calls += 1
        return self.copies.get(book, (0, "-")) if self.up else None


def main():
    q = int(input())
    n, w, r = [int(x) for x in input().split()]
    nodes = [Node() for _ in range(n)]
    shelves = Shelves(nodes, w, r)
    version = 0
    for _ in range(q - 1):
        word = input().split()
        Node.calls = 0
        if word[0] in ("down", "up"):
            nodes[int(word[1])].up = word[0] == "up"
        elif word[0] == "write":
            version += 1
            ok = shelves.write(word[1], version, word[2])
            print("stored" if ok else "failed", f"v{version}", f"calls {Node.calls}")
        else:
            copy = shelves.read(word[1], int(word[2]))
            text = "no quorum" if copy is None else f"{copy[1]} v{copy[0]}"
            print(text, f"calls {Node.calls}")


main()
