import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, right = data[0], data[1]
    r, d, c, p, q = (data[2 + k * n : 2 + (k + 1) * n] for k in range(5))
    pieces = []
    value = 0
    for i in range(n):
        right += r[i]
        value += q[i] * d[i]
        while pieces and min(pieces)[0] <= -p[i]:
            pieces.remove(min(pieces))
        if d[i]:
            pieces.append([q[i], d[i]])
        total = sum(x[1] for x in pieces)
        if total < right:
            pieces.append([-p[i], right - total])
        extra = total - right
        while extra > 0:
            first = min(pieces)
            cut = min(extra, first[1])
            first[1] -= cut
            extra -= cut
            if not first[1]:
                pieces.remove(first)
        while right > c[i]:
            last = max(pieces)
            cut = min(right - c[i], last[1])
            value -= last[0] * cut
            last[1] -= cut
            right -= cut
            if not last[1]:
                pieces.remove(last)
    print(value - sum(k * size for k, size in pieces if k > 0))


main()
