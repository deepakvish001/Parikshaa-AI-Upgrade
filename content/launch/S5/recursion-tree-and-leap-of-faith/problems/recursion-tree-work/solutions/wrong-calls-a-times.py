import sys

MOD = 1_000_000_007


# Wrong (too slow): it really makes the a calls, one per helper, instead of making one call
# and multiplying by a. The answers are right, but the tree has a^depth leaves: for a = 2 and
# n = 10^18 that is 2^60 calls, so it never finishes.
def tree_cost(a, b, c, n):
    if n == 0:
        return 0
    total = pow(n % MOD, c, MOD)
    for _ in range(a):
        total = (total + tree_cost(a, b, c, n // b)) % MOD
    return total


data = sys.stdin.read().split()
t = int(data[0])
out = []
for q in range(t):
    a, b, c, n = map(int, data[1 + 4 * q:5 + 4 * q])
    out.append(str(tree_cost(a, b, c, n)))
print("\n".join(out))
