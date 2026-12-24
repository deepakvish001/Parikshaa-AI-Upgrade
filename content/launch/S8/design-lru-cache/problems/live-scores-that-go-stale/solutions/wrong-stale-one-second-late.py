import sys
from collections import OrderedDict


class LiveScores:
    def __init__(self, capacity, life):
        self.capacity = capacity
        self.life = life
        self.used = OrderedDict()  # match -> score, longest unused first
        self.ends = OrderedDict()  # match -> stale time, saved longest ago first

    def drop_stale(self, t):
        used, ends = self.used, self.ends
        while ends:
            first = next(iter(ends))
            if ends[first] >= t:
                break
            del ends[first]
            del used[first]

    def save(self, t, match, score):
        self.drop_stale(t)
        used, ends = self.used, self.ends
        if match in used:
            del used[match]
            del ends[match]
        elif len(used) == self.capacity:
            old = used.popitem(last=False)[0]
            del ends[old]
        used[match] = score
        ends[match] = t + self.life  # viz: save

    def read(self, t, match):
        self.drop_stale(t)
        used = self.used
        if match not in used:
            return -1
        used.move_to_end(match)  # viz: read
        return used[match]

    def alive(self, t):
        self.drop_stale(t)
        used = self.used
        number = len(used)  # viz: alive
        return number


def main():
    data = iter(sys.stdin.read().split())
    capacity, life, q = int(next(data)), int(next(data)), int(next(data))
    app = LiveScores(capacity, life)
    out = []
    for _ in range(q):
        op, t = next(data), int(next(data))
        if op == "S":
            match = int(next(data))
            app.save(t, match, int(next(data)))
        elif op == "R":
            out.append(app.read(t, int(next(data))))
        else:
            out.append(app.alive(t))
    print("\n".join(map(str, out)))


main()
