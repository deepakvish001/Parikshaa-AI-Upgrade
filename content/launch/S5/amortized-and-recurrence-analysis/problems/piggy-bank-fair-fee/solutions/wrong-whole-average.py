import sys
from math import gcd


def fair_fee(n, c, f):
    # Bug: uses the average over the whole day, total / n. The bank must stay non-negative after
    # EVERY push, and right after a growth the running average is higher.
    cap, copies = c, 0
    while cap <= n - 1:
        copies += cap
        if cap > (n - 1) // f:
            break
        cap *= f
    total = n + copies
    g = gcd(total, n)
    return total // g, n // g


data = sys.stdin.buffer.read().split()
t = int(data[0])
out = []
for q in range(t):
    n, c, f = int(data[1 + 3 * q]), int(data[2 + 3 * q]), int(data[3 + 3 * q])
    p, r = fair_fee(n, c, f)
    out.append("%d/%d" % (p, r))
print("\n".join(out))
