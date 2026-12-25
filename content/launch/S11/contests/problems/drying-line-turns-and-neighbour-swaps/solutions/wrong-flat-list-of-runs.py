import sys


def cut(runs, k):
    seen = 0
    for i, (a, d, c) in enumerate(runs):
        if seen == k:
            return i
        if k < seen + c:
            keep = k - seen
            runs[i : i + 1] = [(a, d, keep), (a + d * keep, d, c - keep)]
            return i + 1
        seen += c
    return len(runs)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    sides = [[(1, 2, (n + 1) // 2)], [(2, 2, n // 2)] if n > 1 else []]
    for k in range(q):
        kind, l, r = data[2 + 3 * k : 5 + 3 * k]
        bounds = ((l // 2, (r + 1) // 2), ((l - 1) // 2, r // 2))
        where = []
        for side in (0, 1):
            x = cut(sides[side], bounds[side][0])
            y = cut(sides[side], bounds[side][1])
            where.append((x, y))
        mid = [sides[s][where[s][0] : where[s][1]] for s in (0, 1)]
        if kind == 1:
            mid = [[(a + d * (c - 1), -d, c) for a, d, c in reversed(m)] for m in mid]
            if (r - l + 1) % 2 == 0:
                mid.reverse()
        elif kind == 2:
            mid.reverse()
        else:
            total = 0
            for a, d, c in mid[0 if l % 2 else 1]:
                total += c * a + d // 2 * c * (c - 1)
            print(total)
        for side in (0, 1):
            sides[side][where[side][0] : where[side][1]] = mid[side]


main()
