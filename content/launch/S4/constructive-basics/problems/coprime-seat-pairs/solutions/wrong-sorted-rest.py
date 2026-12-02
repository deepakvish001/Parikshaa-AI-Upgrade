import sys
from math import gcd

# Mistake: after the friends' team it pairs the other tokens in sorted order, 2 by 2, trusting that
# neighbours in the list are neighbours in number. When the smaller friend token is even, the list
# has gaps in the wrong places: for n = 3, x = 2, y = 5 it pairs 1 3 and 4 6, and gcd(4, 6) = 2.
data = sys.stdin.buffer.read().split()
t = int(data[0])
out = []
for tc in range(t):
    n, x, y = int(data[1 + 3 * tc]), int(data[2 + 3 * tc]), int(data[3 + 3 * tc])
    if gcd(x, y) != 1 or (x + y) % 2 == 0:
        out.append("-1")
        continue
    rest = [v for v in range(1, 2 * n + 1) if v != x and v != y]
    out.append(f"{x} {y}")
    for i in range(0, len(rest), 2):
        out.append(f"{rest[i]} {rest[i + 1]}")
sys.stdout.write("\n".join(out) + "\n")
