from bisect import bisect_left


def spot(text, size):
    """The hash of the statement: a position from 0 to size - 1."""
    h = 0
    for c in text:
        h = (h + ord(c)) ** 3 % size
    return h


class Ring:
    def __init__(self, size, servers):
        self.size = size
        at = {}
        for name, points in servers:
            for i in range(1, points + 1):
                place = spot(f"{i}#{name}", size)
                if place not in at or name < at[place]:
                    at[place] = name
        self.places = sorted(at)
        self.names = [at[place] for place in self.places]
        self.held = {}
        before = self.places[-1] - size
        for place, name in zip(self.places, self.names):
            self.held[name] = self.held.get(name, 0) + place - before
            before = place

    def owner(self, key):
        i = bisect_left(self.places, spot(key, self.size) + 1)
        if i == len(self.places):
            i = 0
        return self.names[i]

    def share(self, name):
        return self.held.get(name, 0)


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
