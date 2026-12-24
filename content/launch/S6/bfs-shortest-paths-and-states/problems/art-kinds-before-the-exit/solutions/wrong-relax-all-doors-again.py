import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[:3]
    bit = [0] + [(1 << x - 1) if x else 0 for x in data[3:3 + n]]
    rest = data[3 + n:]
    doors = [(rest[2 * i], rest[2 * i + 1]) for i in range(m)]
    best = {(1, bit[1]): 0}
    changed = True
    while changed:
        changed = False
        for a, b in doors:
            for u, v in ((a, b), (b, a)):
                for seen in range(256):
                    if (u, seen) in best:
                        key = (v, seen | bit[v])
                        if best[(u, seen)] + 1 < best.get(key, 10**9):
                            best[key] = best[(u, seen)] + 1
                            changed = True
    found = [d for (room, seen), d in best.items() if room == n and bin(seen).count("1") >= k]
    print(min(found) if found else -1)


main()
