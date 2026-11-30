import sys

sys.setrecursionlimit(10000)


# Brute force: build the whole ruler R(k) as a list and read position p.
# R(k) has 2^k - 1 numbers, so this works only for small k (k <= 18 is 262143 numbers).
def build(k):
    if k == 1:
        return [1]
    half = build(k - 1)
    return half + [k] + half


data = sys.stdin.read().split()
t = int(data[0])
cache = {}
out = []
for q in range(t):
    k = int(data[1 + 2 * q])
    p = int(data[2 + 2 * q])
    if k not in cache:
        cache[k] = build(k)
    out.append(str(cache[k][p - 1]))
print("\n".join(out))
