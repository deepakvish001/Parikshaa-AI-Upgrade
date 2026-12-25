from itertools import permutations


def main():
    n, x = map(int, input().split())
    counters = []
    for _ in range(n):
        name, m, p = input().split()
        counters.append((name, int(m), int(p)))
    best = None
    for order in permutations(counters):
        charge = x
        for _, m, p in order:
            charge = charge * m + p
        key = (charge, [c[0] for c in order])
        if best is None or key < best:
            best = key
    print(*best[1])
    print(best[0])


main()
