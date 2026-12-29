from bisect import bisect_left


def spot(text, size):
    """The hash of the statement: a position from 0 to size - 1."""
    h = 0
    for c in text:
        h = (h + ord(c)) ** 3 % size
    return h


class Balancer:
    def __init__(self, size, points, extra):
        self.size, self.points, self.extra = size, points, extra
        self.stands = []
        self.load = {}
        self.server = {}

    def up(self, name):
        self.load[name] = 0
        for i in range(1, self.points + 1):
            self.stands.append((spot(f"{i}#{name}", self.size), name))
        self.stands.sort()

    def connect(self, bus):
        if bus in self.server:
            return self.server[bus]
        share = (100 + self.extra) * (len(self.server) + 1)
        whole = 100 * len(self.load)
        cap = (share + whole - 1) // whole
        i = bisect_left(self.stands, (spot(bus, self.size), ""))
        while self.load[self.stands[i % len(self.stands)][1]] >= cap:
            i += 1
        name = self.stands[i % len(self.stands)][1]
        self.server[bus] = name
        self.load[name] += 1
        return name

    def close(self, bus):
        if bus in self.server:
            self.load[self.server.pop(bus)] -= 1

    def down(self, name):
        self.stands = [stand for stand in self.stands if stand[1] != name]
        del self.load[name]
        lost = [bus for bus, server in self.server.items() if server == name]
        for bus in lost:
            del self.server[bus]
        moves = []
        for bus in lost:
            i = bisect_left(self.stands, (spot(bus, self.size), ""))
            heir = self.stands[i % len(self.stands)][1]
            self.server[bus] = heir
            self.load[heir] += 1
            moves.append((bus, heir))
        return moves


# ---- The program around your class. ----
def main():
    q = int(input())
    balancer = Balancer(*[int(x) for x in input().split()])
    for _ in range(q - 1):
        kind, word = input().split()
        if kind == "up":
            balancer.up(word)
        elif kind == "connect":
            print(word, balancer.connect(word))
        elif kind == "close":
            balancer.close(word)
        else:
            moves = balancer.down(word)
            for bus, server in moves:
                print(bus, "->", server)
            print("moved", len(moves))


main()
