import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k, b = data[:4]
    shops = data[4:4 + k]
    rest = data[4 + k:]
    lanes = [(rest[2 * i], rest[2 * i + 1]) for i in range(m)]
    best = {(1, b): 0}
    changed = True
    while changed:
        changed = False
        moves = [(u, v) for u, v in lanes] + [(v, u) for u, v in lanes]
        for u, v in moves:
            for units in range(1, b + 1):
                if (u, units) in best and best[(u, units)] + 1 < best.get((v, units - 1), 10**9):
                    best[(v, units - 1)] = best[(u, units)] + 1
                    changed = True
        for s in shops:
            for units in range(b):
                if (s, units) in best and best[(s, units)] + 1 < best.get((s, b), 10**9):
                    best[(s, b)] = best[(s, units)] + 1
                    changed = True
    found = [t for (u, units), t in best.items() if u == n]
    print(min(found) if found else -1)


main()
