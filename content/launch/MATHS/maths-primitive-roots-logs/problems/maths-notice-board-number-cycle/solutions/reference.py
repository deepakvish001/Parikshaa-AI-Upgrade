import sys


def factors(n):
    found = []
    d = 2
    while d * d <= n:
        if n % d == 0:
            e = 0
            while n % d == 0:
                n //= d
                e += 1
            found.append((d, e))
        d += 1 if d == 2 else 2
    if n > 1:
        found.append((n, 1))
    return found


def notice_cycle(a, m):
    # Return [s, p] for the board that starts at 1 % m and is multiplied by a.
    s, rest, phi = 0, 1, 1
    for q, e in factors(m):
        if a % q == 0:
            v, b = 0, a
            while b % q == 0:
                b //= q
                v += 1
            s = max(s, (e + v - 1) // v)
        else:
            rest *= q ** e
            phi *= (q - 1) * q ** (e - 1)
    order = phi
    for r, _ in factors(phi):
        while order % r == 0 and pow(a, order // r, rest) == 1 % rest:
            order //= r
    res = [s, order]  # viz: done
    return res


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        print(*notice_cycle(int(data[2 * i + 1]), int(data[2 * i + 2])))


main()
