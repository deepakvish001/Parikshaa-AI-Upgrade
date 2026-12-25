import sys


def convoy_ends(v, ops):
    # ops are (t, i, x) with posts numbered from 1. Return the answers of type 2.
    n = len(v)
    size = 1
    while size < n:
        size *= 2
    total = [0] * (2 * size)
    big = [0] * (2 * size)
    total[size:size + n] = v
    big[size:size + n] = v
    for k in range(size - 1, 0, -1):
        total[k] = total[2 * k] + total[2 * k + 1]
        big[k] = max(big[2 * k], big[2 * k + 1])
    out = []
    for t, i, x in ops:
        if t == 1:
            k = size + i - 1
            total[k] = big[k] = x
            k //= 2
            while k:
                total[k] = total[2 * k] + total[2 * k + 1]
                big[k] = big[2 * k] if big[2 * k] > big[2 * k + 1] else big[2 * k + 1]
                k //= 2
            continue
        k, s, m, ans = size + i - 1, 0, 0, -1
        while True:
            top = big[k] if big[k] > m else m
            if s + total[k] - top >= x:
                while k < size:
                    k *= 2
                    top = big[k] if big[k] > m else m
                    if s + total[k] - top < x:
                        s, m = s + total[k], top
                        k += 1
                ans = k - size + 1
                break
            s, m = s + total[k], top  # viz: skip
            while k & 1:
                k //= 2
            if k == 0:
                break
            k += 1
        out.append(ans)
    return out


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, q = d[0], d[1]
    v = d[2:2 + n]
    ops = [tuple(d[2 + n + 3 * j:5 + n + 3 * j]) for j in range(q)]
    print("\n".join(map(str, convoy_ends(v, ops))))


main()
