import sys
import decimal

P = 998244353
EXACT = decimal.Context(prec=decimal.MAX_PREC, Emax=decimal.MAX_EMAX, Emin=decimal.MIN_EMIN)


def multiply(a, b):
    # write each list as one huge decimal number (24 digits a slot); decimal multiplies those with a fast transform
    if not a or not b:
        return []
    if len(a) > len(b):
        a, b = b, a
    if len(a) <= 24:
        out = [0] * (len(a) + len(b) - 1)
        for i, v in enumerate(a):
            out[i:i + len(b)] = [u + v * w for u, w in zip(out[i:i + len(b)], b)]
        return [u % P for u in out]
    x = decimal.Decimal("".join(["%024d" % v for v in a[::-1]]))
    y = decimal.Decimal("".join(["%024d" % v for v in b[::-1]]))
    total = 24 * (len(a) + len(b) - 1)
    z = str(EXACT.multiply(x, y)).zfill(total)
    return [int(z[i - 24:i]) % P for i in range(total, 0, -24)]


def captain_totals(players):
    def solve(low, high):
        if high - low == 1:
            w = players[low]
            doubled = [0] * (2 * len(w) - 1)
            doubled[::2] = w
            return w, doubled  # viz: one
        mid = (low + high) // 2
        a1, b1 = solve(low, mid)
        a2, b2 = solve(mid, high)
        left = multiply(b1, a2)
        right = multiply(a1, b2)
        if len(left) < len(right):
            left, right = right, left
        for i, v in enumerate(right):
            left[i] = (left[i] + v) % P
        return multiply(a1, a2), multiply(b1, a2)  # viz: join

    return solve(0, len(players))[1]


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    players = []
    at = 1
    for _ in range(data[0]):
        d = data[at]
        players.append(data[at + 1:at + d + 2])
        at += d + 2
    print(*captain_totals(players))


main()
