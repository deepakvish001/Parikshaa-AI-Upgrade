import sys

# Plainly correct: for each query, multiply the codes of the stations l..r, taking the
# remainder after each multiplication.
MOD = 1000000007
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
a = [0] + [int(x) for x in data[2:2 + n]]
out = []
for k in range(q):
    l, r = int(data[2 + n + 2 * k]), int(data[3 + n + 2 * k])
    prod = 1
    for i in range(l, r + 1):
        prod = prod * a[i] % MOD
    out.append(prod)
print("\n".join(map(str, out)))
