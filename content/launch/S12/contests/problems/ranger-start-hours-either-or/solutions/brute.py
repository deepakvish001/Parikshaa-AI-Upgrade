import sys
from itertools import product


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    notes = [data[2 + 6 * i: 8 + 6 * i] for i in range(m)]
    useful = {0}
    for x in notes:
        for h in (int(x[2]), int(x[5])):
            useful.add(h)
            useful.add(h + 1)
    useful = sorted(useful)

    def holds(hours, a, s, p):
        h = hours[int(a) - 1]
        return h >= int(p) if s == ">=" else h <= int(p)

    for k, limit in enumerate(useful):
        for hours in product(useful[:k + 1], repeat=n):
            if all(holds(hours, *x[:3]) or holds(hours, *x[3:]) for x in notes):
                print(limit)
                return
    print(-1)


main()
