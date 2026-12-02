import sys
from math import gcd


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [0] + [int(t) for t in data[1:1 + n]]  # a[1..n], 1-based
    # pre[i] = gcd(a[1..i]), suf[i] = gcd(a[i..n]). The empty gcd is 0, because gcd(0, x) = x.
    pre = [0] * (n + 2)
    suf = [0] * (n + 2)
    for i in range(1, n + 1):
        pre[i] = gcd(pre[i - 1], a[i])
    for i in range(n, 0, -1):
        suf[i] = gcd(suf[i + 1], a[i])
    res = [0] * (n + 1)
    best_i, best_g = 0, 0
    for i in range(1, n + 1):
        # Everything except a[i] is a[1..i-1] together with a[i+1..n].
        g = gcd(pre[i - 1], suf[i + 1])
        res[i] = g  # viz: skip
        if g > best_g:  # strictly larger: on a tie the smaller i stays
            best_g = g
            best_i = i  # viz: best
    sys.stdout.write(" ".join(map(str, res[1:])) + "\n" + f"{best_i} {best_g}\n")


main()
