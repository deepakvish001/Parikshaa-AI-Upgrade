import sys


def main():
    data = sys.stdin.read().split()
    for at in range(1, 4 * int(data[0]), 4):
        n, m, a, b = (int(x) for x in data[at:at + 4])

        def floors(c, d):
            total, k, mod, step, add = 0, n + 1, m, c, d
            while k:
                total += (k - 1) * k // 2 * (step // mod)
                step %= mod
                total += k * (add // mod)
                add %= mod
                last = step * k + add
                if last < mod:
                    break
                k, add, mod, step = last // mod, last % mod, step, mod
            return total

        gap = (b - a) % m
        ahead = floors(b, 0) - floors(a, 0) - floors(gap, 0)
        if b < a:
            ahead += n * (n + 1) // 2
        print(n - ahead)


main()
