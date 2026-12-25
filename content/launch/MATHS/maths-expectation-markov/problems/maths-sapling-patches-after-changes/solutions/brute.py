import sys


def forecast(n, p):
    total = 0
    for mask in range(1 << n):
        weight = 1
        patches = 0
        before = False
        for i in range(n):
            up = bool(mask >> i & 1)
            weight *= p[i] if up else 100 - p[i]
            if up and not before:
                patches += 1
            before = up
        total += weight * patches
    return total * 10000 // 100 ** n


def main():
    data = [int(t) for t in sys.stdin.read().split()]
    n, q = data[0], data[1]
    p = data[2:2 + n]
    out = [forecast(n, p)]
    for k in range(q):
        i, x = data[2 + n + 2 * k], data[3 + n + 2 * k]
        p[i - 1] = x
        out.append(forecast(n, p))
    print(*out)


main()
