import sys


def count_fences(n, k, x, y):
    # Posts are (x[i], y[i]), counter-clockwise. Return the number of allowed fences.
    px = [value - x[0] for value in x] * 2
    py = [value - y[0] for value in y] * 2
    area = [0] * (2 * n + 1)
    for t in range(2 * n):
        u = (t + 1) % n
        area[t + 1] = area[t] + px[t] * py[u] - px[u] * py[t]
    total = area[n]
    found = 0
    for i in range(n):
        for j in range(i + 1, i + n):
            part = area[j] - area[i] + px[j] * py[i] - px[i] * py[j]
            if k <= part <= total - k:
                found += 1
    return found // 2
    lo = hi = 1
    for i in range(n):
        ax, ay, base = px[i], py[i], area[i]
        if lo <= i:
            lo = i + 1
        while lo < i + n and area[lo] - base + px[lo] * ay - ax * py[lo] < k:
            lo += 1
        if hi < lo:
            hi = lo
        while hi < i + n and area[hi] - base + px[hi] * ay - ax * py[hi] <= total - k:
            hi += 1
        found += hi - lo  # viz: post
    return found // 2


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    x = [int(v) for v in data[2:2 * n + 2:2]]
    y = [int(v) for v in data[3:2 * n + 2:2]]
    print(count_fences(n, k, x, y))


main()
