import sys
from math import gcd

data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:n + 1]]
v = [int(x) for x in data[n + 1:]]


def best(values):
    top, arg = None, None
    cur = s = t = 0
    cs = ct = 0
    for i in range(n):
        if cur <= 0:
            cur, cs, ct = 0, 0, 0
        cur += values[i]
        cs += a[i]
        ct += v[i]
        if top is None or cur > top:
            top, arg = cur, (cs, ct)
    return arg


s, t = best(a)
if s <= 0:
    s, t = 0, 1
while s > 0:
    ns, nt = best([2 * s * t * x - s * s * y for x, y in zip(a, v)])
    if ns > 0 and ns * ns * t > s * s * nt:
        s, t = ns, nt
    else:
        break
p, q = s * s, t
g = gcd(p, q)
print(p // g, q // g)
