from bisect import bisect_left


def spot(text, size):
    """The hash of the statement: a position from 0 to size - 1."""
    h = 0
    for c in text:
        h = (h + ord(c)) ** 3 % size
    return h


class Ring:
    def __init__(self, size, points):
        # TODO: an empty circle, no accounts
        pass

    def join(self, name):
        return []

    def leave(self, name):
        return []

    def put(self, key):
        return "nobody"


# ---- The program around your class. ----
def main():
    q = int(input())
    ring = Ring(*[int(x) for x in input().split()])
    for _ in range(q - 1):
        kind, word = input().split()
        if kind == "put":
            print(word, ring.put(word))
            continue
        moves = ring.join(word) if kind == "join" else ring.leave(word)
        for key, old, new in moves:
            print(key, old, "->", new)
        print("moved", len(moves))


main()
