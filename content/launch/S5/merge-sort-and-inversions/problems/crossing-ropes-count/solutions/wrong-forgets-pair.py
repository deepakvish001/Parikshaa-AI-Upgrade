import sys

sys.setrecursionlimit(10000)


def sort_count(a, tmp, lo, hi):
    # Sort a[lo..hi] and return the inversions inside it (pairs i < j with a[i] > a[j]).
    if lo >= hi:
        return 0
    mid = (lo + hi) // 2
    inv = sort_count(a, tmp, lo, mid) + sort_count(a, tmp, mid + 1, hi)
    i, j, w = lo, mid + 1, lo
    while i <= mid and j <= hi:
        if a[i] <= a[j]:
            tmp[w] = a[i]
            i += 1
        else:
            inv += mid - i + 1  # a[i..mid] are all bigger than a[j]
            tmp[w] = a[j]
            j += 1
        w += 1
    while i <= mid:
        tmp[w] = a[i]
        i += 1
        w += 1
    while j <= hi:
        tmp[w] = a[j]
        j += 1
        w += 1
    a[lo:hi + 1] = tmp[lo:hi + 1]
    return inv


def count_crossings(p):
    # Ropes i < j cross exactly when p[i] > p[j]: count the inversions on a copy.
    b = list(p)
    return sort_count(b, [0] * len(b), 0, len(b) - 1)


def count_between(p, x, y, lo, hi):
    # How many ropes strictly between x and y have a right end strictly between lo and hi.
    return sum(1 for w in p[x + 1:y] if lo < w < hi)


def swap_delta(p, x, y):
    # Change in the crossing count when the right ends of ropes x and y (0-based) are swapped.
    # Only the pair (x, y) and the ropes between x and y can change.
    if x == y:
        return 0
    if x > y:
        x, y = y, x
    u, v = p[x], p[y]
    sign = 1 if u < v else -1  # u < v: the pair (x, y) starts to cross; u > v: it stops
    c = count_between(p, x, y, min(u, v), max(u, v))
    # Mistake: counts only the ropes between x and y and forgets the pair (x, y) itself,
    # which always changes by exactly 1.
    delta = sign * 2 * c
    return delta


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    p = [int(v) for v in data[2:2 + n]]
    total = count_crossings(p)
    out = [str(total)]
    pos = 2 + n
    for _ in range(q):
        x, y = int(data[pos]) - 1, int(data[pos + 1]) - 1
        pos += 2
        total += swap_delta(p, x, y)
        p[x], p[y] = p[y], p[x]
        out.append(str(total))
    sys.stdout.write("\n".join(out) + "\n")


main()
