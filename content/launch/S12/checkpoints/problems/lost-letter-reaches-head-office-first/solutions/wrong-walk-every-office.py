import sys


def letter_chances(p, ops):
    # p[0] is unused. ops holds (1, i, x) or (2, l, s, r). Return one value for every type 2.
    M = 998244353
    n = len(p) - 1
    inv = [0] + [pow(x, -1, M) for x in range(1, 100)]
    ratio = [0] + [(100 - x) * inv[x] % M for x in range(1, 100)]
    size = 1
    while size < n:
        size *= 2
    product = [1] * (2 * size)
    total = [0] * (2 * size)
    for i in range(1, n + 1):
        product[size + i - 1] = total[size + i - 1] = ratio[p[i]]
    for k in range(size - 1, 0, -1):
        product[k] = product[2 * k] * product[2 * k + 1] % M
        total[k] = (total[2 * k] + product[2 * k] * total[2 * k + 1]) % M

    def stretch(a, b):
        left_p, left_s, right_p, right_s = 1, 0, 1, 0
        lo, hi = size + a - 1, size + b
        while lo < hi:
            if lo & 1:
                left_s = (left_s + left_p * total[lo]) % M  # viz: left
                left_p = left_p * product[lo] % M
                lo += 1
            if hi & 1:
                hi -= 1
                right_s = (total[hi] + product[hi] * right_s) % M  # viz: right
                right_p = product[hi] * right_p % M
            lo >>= 1
            hi >>= 1
        return (left_s + left_p * right_s) % M

    out = []
    for op in ops:
        if op[0] == 1:
            k = size + op[1] - 1
            product[k] = total[k] = ratio[op[2]]
            k //= 2
            while k:
                product[k] = product[2 * k] * product[2 * k + 1] % M
                total[k] = (total[2 * k] + product[2 * k] * total[2 * k + 1]) % M  # viz: up
                k //= 2
        else:
            _, l, s, r = op
            here = [product[size + i] for i in range(size)]
            run, bottom, top = 1, 1, 1
            for i in range(l + 1, r):
                run = run * here[i - 1] % M
                bottom = (bottom + run) % M
                if i < s:
                    top = bottom
            out.append(top * pow(bottom, -1, M) % M)  # viz: answer
    return out


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    p = [0] + [next(data) for _ in range(n)]
    ops = []
    for _ in range(q):
        if next(data) == 1:
            ops.append((1, next(data), next(data)))
        else:
            ops.append((2, next(data), next(data), next(data)))
    print(*letter_chances(p, ops), sep="\n")


main()
