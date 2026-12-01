import sys

# Mistake: handles k >= n but forgets k = 1. Then the cycle 2k - 2 is 0, and range(r, n, 0)
# raises "range() arg 3 must not be zero".
data = sys.stdin.read().split()
t = int(data[0])
res = []
for i in range(t):
    k, s = int(data[1 + 2 * i]), data[2 + 2 * i]
    n = len(s)
    if k >= n:
        res.append(s)
        continue
    cycle = 2 * k - 2
    out = []
    for r in range(k):
        for j in range(r, n, cycle):
            out.append(s[j])
            mid = j + cycle - 2 * r
            if 0 < r < k - 1 and mid < n:
                out.append(s[mid])
    res.append("".join(out))
print("\n".join(res))
