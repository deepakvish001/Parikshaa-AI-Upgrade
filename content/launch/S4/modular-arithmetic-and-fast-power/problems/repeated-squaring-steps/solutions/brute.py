import sys

# Plainly correct: do what Meher does, square the side k times.
MOD = 1000000007
data = sys.stdin.read().split()
q = int(data[0])
out = []
for i in range(q):
    x, k = int(data[1 + 2 * i]), int(data[2 + 2 * i])
    v = x % MOD
    for _ in range(k):
        v = v * v % MOD
    out.append(v)
print("\n".join(map(str, out)))
