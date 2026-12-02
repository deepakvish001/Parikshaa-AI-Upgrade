import sys
from itertools import permutations

# Plainly correct for small n: try every order of the tickets 1..n, work out the board
# readings of each order, and print the first order whose readings are exactly q.
# If no order matches, print -1.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for c in range(t):
    n = int(data[pos])
    q = [int(x) for x in data[pos + 1:pos + 1 + n]]
    pos += 1 + n
    found = None
    for p in permutations(range(1, n + 1)):
        best = 0
        ok = True
        for i in range(n):
            best = max(best, p[i])
            if best != q[i]:
                ok = False
                break
        if ok:
            found = p
            break
    out.append("-1" if found is None else " ".join(map(str, found)))
print("\n".join(out))
