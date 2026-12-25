import sys
from decimal import Decimal, MAX_EMAX, getcontext

MOD = 998244353


getcontext().prec = 10**7
getcontext().Emax = MAX_EMAX


def multiply(a, b, keep):
    # Pack each list into one long decimal, 24 digits a number, and multiply once.
    whole_a = Decimal("".join(["%024d" % x for x in reversed(a)]))
    whole_b = Decimal("".join(["%024d" % x for x in reversed(b)]))
    text = format(whole_a * whole_b, "f").zfill(24 * (len(a) + len(b) - 1))
    size = len(text)
    out = [int(text[i - 24:i]) % MOD for i in range(size, max(0, size - 24 * keep), -24)]
    return out + [0] * (keep - len(out))


def count_chains(n, a, b, c):
    # Return the number of valid chains of n units, modulo MOD.
    fact = [1]
    for i in range(1, max(a, b) + 1):
        fact.append(fact[-1] * i % MOD)
    back = [pow(x, MOD - 2, MOD) for x in fact]
    left = [fact[a] * back[i] * back[a - i] % MOD for i in range(a + 1)]
    right = [fact[b] * back[i] * back[b - i] * (-1) ** (b - i) % MOD for i in range(b + 1)]
    coef = multiply(left, right, a + b + 1)
    e = n % (MOD - 1)
    total = 0
    for j in range(a + b + 1):
        base = 2 * j - a - b + c
        if base != 0:
            total = (total + coef[j] * pow(base, e, MOD)) % MOD  # viz: term
    return total * pow(pow(2, a + b, MOD), MOD - 2, MOD) % MOD


def main():
    n, a, b, c = map(int, sys.stdin.read().split())
    print(count_chains(n, a, b, c))


main()
