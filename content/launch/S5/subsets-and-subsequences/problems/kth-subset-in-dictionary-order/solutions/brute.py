import sys

# Brute force: build every non-empty subset of 1..n as an increasing list, sort the lists
# (Python compares lists in dictionary order, a prefix first), and take entry k - 1.
data = sys.stdin.read().split()
t = int(data[0])
cache = {}
out = []
for q in range(t):
    n, k = int(data[1 + 2 * q]), int(data[2 + 2 * q])
    if n not in cache:
        lists = []
        for mask in range(1, 1 << n):
            lists.append([i + 1 for i in range(n) if mask >> i & 1])
        lists.sort()
        cache[n] = lists
    out.append(" ".join(map(str, cache[n][k - 1])))
print("\n".join(out))
