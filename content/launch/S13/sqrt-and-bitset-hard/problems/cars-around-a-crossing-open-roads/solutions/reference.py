import sys
from operator import mul

LIMIT = 400


def cars_around(n, roads, events):
    # roads[i] = (a, b) is road i (index 0 is not used); an event is (1, v, x), (2, u, 0) or (3, i, 0). Return a list.
    near = [[] for _ in range(n + 1)]
    for a, b in roads[1:]:
        near[a].append(b)
        near[b].append(a)
    code = [-1] * (n + 1)
    busy = 0
    for v in range(1, n + 1):
        if len(near[v]) > LIMIT:
            code[v] = busy
            busy += 1
    hubs = [[w for w in line if code[w] >= 0] for line in near]
    ways = [None] * (n + 1)

    def line_of(v):
        if ways[v] is None:
            ways[v] = [0] * busy
        return ways[v]

    def meet(a, b, sign):
        # the road between a and the quiet crossing b counts now (+1) or no more (-1)
        if not hubs[b]:
            return
        line = line_of(a)
        for w in hubs[b]:
            line[code[w]] += sign
        if code[a] >= 0:
            for v in near[b]:
                if v != a:
                    line_of(v)[code[a]] += sign

    for b in range(1, n + 1):
        if code[b] < 0 and hubs[b]:
            for v in near[b]:
                line = line_of(v)
                for w in hubs[b]:
                    line[code[w]] += 1
    cars = [0] * (n + 1)
    sent = [0] * busy
    held = [0] * busy
    is_open = [True] * len(roads)
    answers = []
    for what, v, x in events:
        if what == 1:
            if code[v] >= 0:
                sent[code[v]] += x
            elif ways[v]:
                held = [h + x * c for h, c in zip(held, ways[v])]
            for w in near[v] if code[v] < 0 else hubs[v]:
                cars[w] += x  # viz: send
        elif what == 2:
            total = sum(map(mul, sent, ways[v])) if ways[v] else 0
            if code[v] >= 0:
                total += held[code[v]]
            for w in near[v] if code[v] < 0 else hubs[v]:
                total += cars[w]  # viz: ask
            answers.append(total)
        else:
            both = (roads[v], roads[v][::-1])
            if is_open[v]:
                for a, b in both:
                    if code[b] < 0:
                        meet(a, b, -1)
                        if code[a] >= 0:
                            late = sent[code[a]]
                            for w in hubs[b]:
                                held[code[w]] += late
                            cars[b] += late
                            held[code[a]] -= cars[b]
                for a, b in both:
                    if code[a] < 0:
                        near[a].remove(b)
                    if code[b] >= 0:
                        hubs[a].remove(b)
            else:
                for a, b in both:
                    if code[a] < 0:
                        near[a].append(b)
                    if code[b] >= 0:
                        hubs[a].append(b)
                for a, b in both:
                    if code[b] < 0:
                        meet(a, b, 1)
                        if code[a] >= 0:
                            late = sent[code[a]]
                            held[code[a]] += cars[b]
                            for w in hubs[b]:
                                held[code[w]] -= late
                            cars[b] -= late
            is_open[v] = not is_open[v]
    return answers


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m, q = data[:3]
    ends = data[3:3 + 2 * m]
    roads = [(0, 0)] + list(zip(ends[::2], ends[1::2]))
    at, events = 3 + 2 * m, []
    for _ in range(q):
        what = data[at]
        events.append((what, data[at + 1], data[at + 2] if what == 1 else 0))
        at += 3 if what == 1 else 2
    print("\n".join(map(str, cars_around(n, roads, events))))


main()
