import sys
from math import gcd


def chain(xs, ys, lo, hi, side):
    # side 1 gives the upper chain of points lo..hi, side -1 the lower one
    hull = []
    for k in range(lo, hi + 1):
        x, y = xs[k], ys[k]
        while len(hull) > 1:
            i, j = hull[-2], hull[-1]
            if ((xs[j] - xs[i]) * (y - ys[i]) - (ys[j] - ys[i]) * (x - xs[i])) * side < 0:
                break
            hull.pop()
        hull.append(k)
    return hull


def clearest_run(a, v):
    # Return (p, q): the largest score as a fraction in lowest terms.
    xs, ys = [0], [0]
    for light, noise in zip(a, v):
        xs.append(xs[-1] + noise)
        ys.append(ys[-1] + light)
    p, q = 0, 1

    def solve(lo, hi):
        nonlocal p, q
        if lo == hi:
            return
        mid = (lo + hi) // 2
        solve(lo, mid)
        solve(mid + 1, hi)
        left, right = chain(xs, ys, lo, mid, -1), chain(xs, ys, mid + 1, hi, 1)  # viz: split
        i, j, end = len(left) - 1, 0, len(right) - 1
        while True:
            y = ys[right[j]] - ys[left[i]]
            if y > 0:
                x = xs[right[j]] - xs[left[i]]
                if y * y * q > p * x:
                    p, q = y * y, x
            if i == 0 and j == end:
                return
            if i == 0:
                j += 1
            elif j == end:
                i -= 1
            else:
                r, s, l, m = right[j], right[j + 1], left[i], left[i - 1]
                if (ys[s] - ys[r]) * (xs[l] - xs[m]) >= (ys[l] - ys[m]) * (xs[s] - xs[r]):
                    j += 1
                else:
                    i -= 1

    solve(0, len(a))
    g = gcd(p, q)
    return p // g, q // g


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:n + 1]]
    v = [int(x) for x in data[n + 1:]]
    print(*clearest_run(a, v))


main()
