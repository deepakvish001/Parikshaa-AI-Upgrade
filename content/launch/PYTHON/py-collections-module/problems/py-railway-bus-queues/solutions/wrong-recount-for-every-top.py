import sys
from collections import Counter, defaultdict, deque


class Depot:
    def __init__(self, h):
        self.queues = defaultdict(deque)
        self.boarded = []
        self.history = deque(maxlen=h)

    def join(self, city, name):
        self.queues[city].append(name)

    def urgent(self, city, name):
        self.queues[city].appendleft(name)

    def board(self, city, k):
        line = self.queues[city]
        names = [line.popleft() for _ in range(min(k, len(line)))]
        if names:
            self.boarded.extend([city] * len(names))
            self.history.extend(names)
        return names

    def merge(self, a, b):
        if a != b:
            self.queues[b].extend(self.queues[a])
            self.queues[a].clear()

    def waiting(self, city):
        return len(self.queues[city])

    def recent(self):
        return list(self.history)

    def top(self):
        if not self.boarded:
            return None
        return min(Counter(self.boarded).items(), key=lambda item: (-item[1], item[0]))

    def cities(self):
        return sum(1 for line in self.queues.values() if line)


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
