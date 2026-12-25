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


def inverse(a, n):
    # 1 / a(x), the first n terms; the known part doubles each time.
    out = [pow(a[0], MOD - 2, MOD)]
    while len(out) < n:
        size = min(2 * len(out), n)
        have = len(out)
        fix = [-x % MOD for x in multiply(a[:size], out, size)[have:]]
        out += multiply(out, fix, size - have)
    return out


def count_rings(n, k, chains):
    # chains[i] is the number of chains of length i, chains[0] = 1.
    # Return the list of the numbers of painted rings of length 1..n.
    q = (k - 1) % MOD
    rest = inverse(chains, n + 1)
    kinds, weight = [0], [0]
    for i in range(1, n + 1):
        kinds.append(-rest[i] % MOD)
        weight.append(i * kinds[i] % MOD)  # viz: kind
    first = inverse([1] + [-q * x % MOD for x in kinds[1:]], n + 1)
    second = inverse([1] + kinds[1:], n + 1)
    tail = [(x - y) * q % MOD for x, y in zip(first, second)]
    return multiply(weight, tail, n + 1)[1:]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    print(*count_rings(n, k, [1] + data[2:]))


main()
