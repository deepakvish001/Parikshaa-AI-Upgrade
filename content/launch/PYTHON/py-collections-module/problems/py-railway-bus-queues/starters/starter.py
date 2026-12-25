import sys
from collections import Counter, defaultdict, deque


# Write the class Depot here.
class Depot:
    def __init__(self, h):
        pass
    def join(self, city, name):
        pass
    def urgent(self, city, name):
        pass
    def board(self, city, k):
        return []
    def merge(self, a, b):
        pass
    def waiting(self, city):
        return 0
    def recent(self):
        return []
    def top(self):
        return None
    def cities(self):
        return 0


def main():
    lines = sys.stdin.read().split("\n")
    h, q = map(int, lines[0].split())
    depot = Depot(h)
    out = []
    for text in lines[1:q + 1]:
        part = text.split()
        cmd = part[0]
        if cmd == "J":
            depot.join(part[1], part[2])
        elif cmd == "U":
            depot.urgent(part[1], part[2])
        elif cmd == "B":
            names = depot.board(part[1], int(part[2]))
            out.append(" ".join(names) if names else "-")
        elif cmd == "M":
            depot.merge(part[1], part[2])
        elif cmd == "Q":
            out.append(str(depot.waiting(part[1])))
        elif cmd == "L":
            names = depot.recent()
            out.append(" ".join(names) if names else "-")
        elif cmd == "T":
            best = depot.top()
            out.append("-" if best is None else f"{best[0]} {best[1]}")
        else:
            out.append(str(depot.cities()))
    print("\n".join(out))


main()
