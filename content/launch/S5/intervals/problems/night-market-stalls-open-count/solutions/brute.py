import sys

# Brute force: for every moment, look at every stall and test l <= p < r.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
st = [(int(data[2 + 2 * k]), int(data[3 + 2 * k])) for k in range(n)]
out = []
for x in data[2 + 2 * n:2 + 2 * n + q]:
    p = int(x)
    out.append(str(sum(1 for l, r in st if l <= p < r)))
print("\n".join(out))
