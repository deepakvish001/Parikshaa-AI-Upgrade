import sys


def phi_of(n):
    result = n
    p = 2
    while p * p <= n:
        if n % p == 0:
            result -= result // p
            while n % p == 0:
                n //= p
        p += 1
    if n > 1:
        result -= result // n
    return result


def pow(base, exponent, mod):
    result = 1 % mod
    for _ in range(exponent):
        result = result * base % mod
    return result


def almanac_value(m, tokens):
    mods = [m]
    while mods[-1] > 1:
        mods.append(phi_of(mods[-1]))
    levels = range(len(mods))
    caps = []
    rows = []
    for token in tokens:
        if token in ("+", "*", "^"):
            cy, ry = caps.pop(), rows.pop()
            cx, rx = caps.pop(), rows.pop()
            if token == "+":
                cap = cx + cy
                row = [(u + v) % k for u, v, k in zip(rx, ry, mods)]
            elif token == "*":
                cap = cx * cy
                row = [u * v % k for u, v, k in zip(rx, ry, mods)]
            else:
                cap = 1 if cx == 1 else cx ** min(cy, 7)
                if cy < 64:
                    row = [pow(rx[i], cy, mods[i]) for i in levels]
                else:
                    row = [pow(rx[i], ry[i + 1] + mods[i + 1], mods[i]) if mods[i] > 1 else 0 for i in levels]
        else:
            number = int(token)
            cap = number
            row = [number % k for k in mods]
        caps.append(min(cap, 64))
        rows.append(row)  # viz: push
    return rows[0][0]


def main():
    data = sys.stdin.read().split()
    print(almanac_value(int(data[0]), data[2:]))


main()
