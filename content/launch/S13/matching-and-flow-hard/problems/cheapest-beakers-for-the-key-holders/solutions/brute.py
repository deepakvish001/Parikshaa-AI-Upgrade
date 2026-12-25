import sys
from itertools import product


def main():
    data = sys.stdin.read().split()
    m, k = int(data[0]), int(data[1])
    stock = [int(x) for x in data[2:2 + m]]
    price = [int(x) for x in data[2 + m:2 + 2 * m]]
    units = []
    pos = 2 + 2 * m
    for _ in range(k):
        opens = [j for j in range(m) if data[pos][j] == "1"]
        units += [opens] * int(data[pos + 1])
        pos += 2

    def enough(have):
        inside = [[] for _ in range(m)]

        def place(u, seen):
            for j in units[u]:
                if j in seen:
                    continue
                seen.add(j)
                if len(inside[j]) < have[j]:
                    inside[j].append(u)
                    return True
                for at, other in enumerate(inside[j]):
                    if place(other, seen):
                        inside[j][at] = u
                        return True
            return False

        return all(place(u, set()) for u in range(len(units)))

    best = None
    for extra in product(range(len(units) + 1), repeat=m):
        cost = sum(x * p for x, p in zip(extra, price))
        if best is None or cost < best:
            if enough([s + x for s, x in zip(stock, extra)]):
                best = cost
    print(best)


main()
