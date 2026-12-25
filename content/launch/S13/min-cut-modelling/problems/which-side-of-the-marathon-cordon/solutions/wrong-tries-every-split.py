import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[0], data[1], data[2]
    roads = [tuple(data[3 + 3 * i:6 + 3 * i]) for i in range(m)]
    rest = data[3 + 3 * m:]
    best, splits = None, []
    for middle in range(1 << (n - 2)):
        race = 1 | middle << 1
        cost = 0
        for u, v, c in roads:
            if race >> (u - 1) & 1 and not race >> (v - 1) & 1:
                cost += c
        if best is None or cost < best:
            best, splits = cost, []
        if cost == best:
            splits.append(race)
    for i in range(q):
        u, v = rest[2 * i], rest[2 * i + 1]
        good = sum(1 for race in splits if race >> (u - 1) & 1 and not race >> (v - 1) & 1)
        print("NEVER" if good == 0 else "ALWAYS" if good == len(splits) else "SOMETIMES")


main()
