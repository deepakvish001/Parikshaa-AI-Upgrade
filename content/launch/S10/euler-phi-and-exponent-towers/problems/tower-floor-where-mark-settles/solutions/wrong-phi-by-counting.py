import sys


def steady_floor(a, m):
    # Return (H, mark).
    chain = [m]
    while chain[-1] > 1:
        rest = chain[-1]
        from math import gcd
        chain.append(sum(1 for k in range(1, rest + 1) if gcd(k, rest) == 1))
        continue
        phi, p = rest, 2
        while p * p <= rest:
            if rest % p == 0:
                while rest % p == 0:
                    rest //= p
                phi -= phi // p
            p += 1
        if rest > 1:
            phi -= phi // rest
        chain.append(phi)  # viz: chain
    size = len(chain)
    row = [1] * size  # floor 0 is the number 1
    marks = []
    for _ in range(40):
        new = [1] * size
        for i in range(size - 1):
            mod, e = chain[i], row[i + 1]
            value = pow(a, e, mod)
            if (a > 1 and e >= 30) or a ** e >= mod:
                value += mod
            new[i] = value
        row = new
        marks.append(row[0] % m)
    h = 40
    while h > 1 and marks[h - 2] == marks[39]:
        h -= 1
    return h, marks[39]


def main():
    data = sys.stdin.read().split()
    for t in range(int(data[0])):
        print(*steady_floor(int(data[2 * t + 1]), int(data[2 * t + 2])))


main()
