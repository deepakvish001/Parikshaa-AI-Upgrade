import sys


def count_chains(length, c, a):
    # Return the number of chains of this length that are not weak, mod 998244353.
    size = length + 1
    f = [0] * size
    f[0] = 1
    short = min(a)
    for x in a:
        step = x * (c + 1) if x == short else size
        for j in range(x, size, step):
            f[j] -= 1  # viz: plus
        for j in range(step, size, step):
            f[j] += 1  # viz: minus
    f = [v % MOD for v in f]
    inverse = [1]
    have = 1
    while have < size:
        have *= 2  # viz: double
        product = multiply(f[:have], inverse)[:have]
        correction = [-v % MOD for v in product]
        correction[0] = (correction[0] + 2) % MOD
        inverse = multiply(inverse, correction)[:have]
    return inverse[length]


def pack(p):
    return Decimal("".join(["%024d" % v for v in reversed(p)]))


def multiply(p, q):
    count = len(p) + len(q) - 1
    digits = format(EXACT.multiply(pack(p), pack(q)), "f").zfill(24 * count)
    return [int(digits[24 * (count - 1 - i):24 * (count - i)]) % MOD for i in range(count)]


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    print(count_chains(data[0], data[1], data[3:]))


from decimal import Context, Decimal, MAX_EMAX, MAX_PREC
EXACT = Context(prec=MAX_PREC, Emax=MAX_EMAX)
MOD = 998244353
main()
