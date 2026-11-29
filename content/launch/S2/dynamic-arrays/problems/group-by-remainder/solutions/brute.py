import sys

# Brute force: for each remainder r from 0 to k - 1, walk the whole input and pick the values with x % k == r.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
v = [int(t) for t in data[2:2 + n]]
for r in range(k):
    picked = [str(x) for x in v if x % k == r]
    print(str(r) + ": " + (" ".join(picked) if picked else "-"))
