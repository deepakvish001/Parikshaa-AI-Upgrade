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


def count_charts(n, c):
    # Return the list of the numbers of charts with 1, 2, ..., n raw compounds.
    q = c + 1
    fact = [1]
    for i in range(1, n + 1):
        fact.append(fact[-1] * i % MOD)
    back = [pow(x, MOD - 2, MOD) for x in fact]
    # weight[i] is 1 / q^(i(i-1)/2)
    under, step, weight = pow(q, MOD - 2, MOD), 1, [1]
    for i in range(n):
        weight.append(weight[-1] * step % MOD)
        step = step * under % MOD
    signed = [back[i] if i % 2 == 0 else MOD - back[i] for i in range(n + 1)]
    charts = inverse([x * w % MOD for x, w in zip(signed, weight)], n + 1)
    scale = fact[n] * pow(q, n * (n - 1) // 2, MOD) % MOD
    # chosen[i] / i!: pairs of a chart and i chosen compounds that are all raw
    chosen = [0] * (n + 1)
    for i in range(n + 1):
        chosen[i] = scale * weight[i] % MOD * charts[n - i] % MOD  # viz: choose
    exact = multiply(chosen[::-1], signed, n + 1)[::-1]
    return [exact[r] * back[r] % MOD for r in range(1, n + 1)]


def main():
    n, c = map(int, sys.stdin.read().split())
    print(*count_charts(n, c))


main()
