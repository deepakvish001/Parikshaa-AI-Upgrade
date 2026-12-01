import sys

# Brute force: look at every price and keep the largest one that fits the purse.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
a = [int(v) for v in data[2:2 + n]]
out = []
for k in range(q):
    x = int(data[2 + n + k])
    best = -1
    for p in a:
        if p <= x and p > best:
            best = p
    out.append(str(best))
print("\n".join(out))
