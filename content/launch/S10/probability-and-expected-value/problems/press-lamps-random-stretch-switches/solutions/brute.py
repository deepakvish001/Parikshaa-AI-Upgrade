import sys


def main():
    data = sys.stdin.read().split()
    n, m, k = int(data[0]), int(data[1]), int(data[2])
    mod = 998244353
    share = pow(m, mod - 2, mod)
    step = [0] * (1 << n)
    for j in range(m):
        left, right = int(data[3 + 2 * j]), int(data[4 + 2 * j])
        mask = 0
        for lamp in range(left, right + 1):
            mask |= 1 << (lamp - 1)
        step[mask] = (step[mask] + share) % mod

    def join(a, b):
        out = [0] * (1 << n)
        for x, p in enumerate(a):
            if p:
                for y, q in enumerate(b):
                    out[x ^ y] = (out[x ^ y] + p * q) % mod
        return out

    result = [0] * (1 << n)
    result[0] = 1
    while k:
        if k & 1:
            result = join(result, step)
        step = join(step, step)
        k >>= 1
    total = 0
    for mask, p in enumerate(result):
        stretches = 0
        before = 0
        for lamp in range(n):
            now = (mask >> lamp) & 1
            if now and not before:
                stretches += 1
            before = now
        total = (total + p * stretches) % mod
    print(total)


main()
