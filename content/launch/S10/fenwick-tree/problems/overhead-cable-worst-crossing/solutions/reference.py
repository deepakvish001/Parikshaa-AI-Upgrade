import sys


def worst_cable(n, cables):
    # cables: list of (a, b) with a < b <= 10**6. Return (cable, crossings, remaining pairs).
    size = 10 ** 6
    cross = [0] * n

    def side(ends):
        tree = [0] * (size + 1)
        order = sorted(range(n), key=lambda i: -ends[i][1])
        start = 0
        while start < n:
            stop = start
            while stop < n and ends[order[stop]][1] == ends[order[start]][1]:
                stop += 1
            for i in order[start:stop]:
                a, b = ends[i]
                inside = 0
                j = b - 1
                while j:
                    inside += tree[j]
                    j &= j - 1
                j = a
                while j:
                    inside -= tree[j]
                    j &= j - 1
                cross[i] += inside  # viz: count
            for i in order[start:stop]:
                j = ends[i][0]
                while j <= size:
                    tree[j] += 1
                    j += j & -j
            start = stop

    side(cables)
    side([(size + 1 - b, size + 1 - a) for a, b in cables])
    most = max(cross)
    return cross.index(most) + 1, most, sum(cross) // 2 - most


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    it = iter(data[1:])
    print(*worst_cable(n, list(zip(it, it))))


main()
