from bisect import bisect_left


def spot(text, size):
    """The hash of the statement: a position from 0 to size - 1."""
    h = 0
    for c in text:
        h = (h + ord(c)) ** 3 % size
    return h


class Balancer:
    def __init__(self, size, points, extra):
        # TODO: the settings, no servers, no buses
        pass

    def up(self, name):
        pass

    def connect(self, bus):
        return "nobody"

    def close(self, bus):
        pass

    def down(self, name):
        return []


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
