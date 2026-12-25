import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, s = data[0], data[1]
    pairs = [(data[i], data[i + 1]) for i in range(2, len(data), 2)]
    ring = {s: 0}
    counts = [1]
    k = 0
    while len(ring) < n:
        k += 1
        found = 0
        for a, b in pairs:
            for x, y in ((a, b), (b, a)):
                if ring.get(x) == k - 1 and y not in ring:
                    ring[y] = k
                    found += 1
        counts.append(found)
    print(*counts)


main()
