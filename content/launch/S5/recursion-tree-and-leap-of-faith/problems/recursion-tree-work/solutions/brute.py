import sys

sys.setrecursionlimit(10000)
MOD = 1_000_000_007


# Brute force: build the literal tree. Every task really calls its a helpers, one by one,
# and the exact cost (no modulo until the end) is added up. Only for small trees.
def literal(a, b, c, n):
    if n == 0:
        return 0
    total = n ** c
    for _ in range(a):
        total += literal(a, b, c, n // b)
    return total


data = sys.stdin.read().split()
t = int(data[0])
out = []
for q in range(t):
    a, b, c, n = map(int, data[1 + 4 * q:5 + 4 * q])
    out.append(str(literal(a, b, c, n) % MOD))
print("\n".join(out))
