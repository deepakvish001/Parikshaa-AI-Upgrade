import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    out = [[] for _ in range(n + 1)]
    for i in range(m):
        out[data[2 + 2 * i]].append(data[3 + 2 * i])
    runs = [[] for _ in range(n + 1)]

    def ride(at, seen):
        runs[at].append(seen)
        for x in out[at]:
            ride(x, seen | {x})

    ride(1, frozenset())
    total = 0
    for a in range(2, n + 1):
        for b in range(a + 1, n + 1):
            total += min(len(x & y) for x in runs[a] for y in runs[b])
    print(total)


main()
