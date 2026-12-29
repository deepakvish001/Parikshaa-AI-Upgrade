from bisect import bisect_left


def spot(text, size):
    """The hash of the statement: a position from 0 to size - 1."""
    h = 0
    for c in text:
        h = (h + ord(c)) ** 3 % size
    return h


class Ring:
    def __init__(self, size, points):
        self.size, self.points = size, points
        self.stands = []
        self.home = {}

    def owner(self, key):
        i = bisect_left(self.stands, (spot(key, self.size), ""))
        return self.stands[i % len(self.stands)][1]

    def join(self, name):
        for i in range(1, self.points + 1):
            self.stands.append((spot(f"{i}#{name}", self.size), name))
        self.stands.sort()
        return self.move([key for key in self.home if self.owner(key) == name])

    def leave(self, name):
        gone = {place for place, who in self.stands if who == name}
        rest = [stand for stand in self.stands if stand[0] not in gone]
        self.stands = rest or [stand for stand in self.stands if stand[1] != name]
        return self.move([key for key in self.home if self.home[key] == name])

    def move(self, keys):
        """Give each of these accounts to its owner of now, and say who had it."""
        moves = []
        for key in sorted(keys):
            old, self.home[key] = self.home[key], self.owner(key)
            moves.append((key, old, self.home[key]))
        return moves

    def put(self, key):
        if key not in self.home:
            self.home[key] = self.owner(key)
        return self.home[key]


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
