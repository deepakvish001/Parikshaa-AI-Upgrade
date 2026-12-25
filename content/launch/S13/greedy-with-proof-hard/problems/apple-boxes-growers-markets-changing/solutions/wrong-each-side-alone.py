import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m, q, w = data[:4]
    r, c = data[4:4 + n], data[4 + n:4 + n + m]
    left, right = sum(min(x, m * w) for x in r), sum(min(x, n * w) for x in c)
    out = [min(left, right)]
    for i in range(q):
        t, x = data[4 + n + m + 2 * i:6 + n + m + 2 * i]
        side, cap = (r, m * w) if t < 3 else (c, n * w)
        more = 1 if t % 2 == 1 else -1
        change = min(side[x - 1] + more, cap) - min(side[x - 1], cap)
        side[x - 1] += more
        if t < 3:
            left += change
        else:
            right += change
        out.append(min(left, right))
    print("\n".join(map(str, out)))


main()
