from bisect import bisect_left


def spot(text, size):
    """The hash of the statement: a position from 0 to size - 1."""
    h = 0
    for c in text:
        h = (h + ord(c)) ** 3 % size
    return h


class Ring:
    def __init__(self, size, servers):
        # TODO: put the points of all servers on the circle
        pass

    def owner(self, key):
        return "nobody"

    def share(self, name):
        return 0


# ---- The program around your class. ----
def main():
    q = int(input())
    size, n = map(int, input().split())
    servers = []
    for _ in range(n):
        name, points = input().split()
        servers.append((name, int(points)))
    ring = Ring(size, servers)
    for _ in range(q - 1 - n):
        kind, word = input().split()
        if kind == "find":
            print(word, ring.owner(word))
        else:
            print(word, "holds", ring.share(word))


main()
