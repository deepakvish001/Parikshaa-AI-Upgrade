import sys

# Plainly correct: for each asked height, look at every board and keep the ones that match.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
h = [int(x) for x in data[2:2 + n]]
out = []
for k in range(q):
    x = int(data[2 + n + k])
    res = [i + 1 for i in range(n) if h[i] == x]
    out.append(" ".join(map(str, res)) if res else "-1")
print("\n".join(out))
