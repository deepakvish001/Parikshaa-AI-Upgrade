import sys


MOD = 998244353


def vat_on_day(rule, first, visits, d):
    # visits is a list of (day, value), days increasing. Return the code of day d.
    k = len(rule)
    back = rule[::-1]  # x^k = back[0] + back[1] x + ... + back[k-1] x^(k-1)

    def times_x(p):
        top = p[-1]
        return [(a + top * b) % MOD for a, b in zip([0] + p[:-1], back)]

    # a polynomial is packed into one long integer, 10 bytes for each coefficient
    def pack(p):
        return int.from_bytes(b"".join([v.to_bytes(10, "little") for v in p]), "little")

    high = []  # high[i] is x^(k+i), packed
    row = back
    for _ in range(k - 1):
        high.append(pack(row))
        row = times_x(row)

    def square(p):
        big = pack(p)
        raw = (big * big).to_bytes(20 * k, "little")
        total = int.from_bytes(raw[: 10 * k], "little")
        for i in range(k - 1):
            at = 10 * (k + i)
            total += int.from_bytes(raw[at : at + 10], "little") % MOD * high[i]
        raw = total.to_bytes(10 * k + 10, "little")
        return [int.from_bytes(raw[i : i + 10], "little") % MOD for i in range(0, 10 * k, 10)]

    def advance(window, days):
        poly = [1] + [0] * (k - 1)
        if k == 1:
            return [window[0] * pow(rule[0], days, MOD) % MOD]
        for bit in bin(days)[2:]:
            poly = times_x(square(poly)) if bit == "1" else square(poly)  # viz: bit
        codes = window[:]
        for _ in range(k - 1):
            codes.append(sum(map(int.__mul__, back, codes[-k:])) % MOD)
        return [sum(map(int.__mul__, poly, codes[i:])) % MOD for i in range(k)]

    if d <= k:
        return first[d - 1]
    window, today = first, k
    for day, value in visits:
        window = advance(window, day - today)
        window[-1] = value
        today = day
    return advance(window, d - today)[-1]


def main():
    data = list(map(int, sys.stdin.read().split()))
    k, m, d = data[:3]
    rest = data[3 + 2 * k :]
    visits = [(rest[2 * i], rest[2 * i + 1]) for i in range(m)]
    print(vat_on_day(data[3 : 3 + k], data[3 + k : 3 + 2 * k], visits, d))


main()
