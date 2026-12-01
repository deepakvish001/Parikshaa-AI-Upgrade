import sys
from itertools import product

# Brute force: try every list of truck numbers along the heaviest-first line. Keep the lists where all k
# trucks weigh the same, write each packing as the trucks' position lists ordered by their first parcel,
# and print the smallest such key. k^n lists, so only for small tests.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
w = [int(x) for x in data[2:2 + n]]
order = sorted(range(n), key=lambda i: (-w[i], i))
line_w = [w[i] for i in order]
best = None
for labels in product(range(k), repeat=n):
    sums = [0] * k
    for p in range(n):
        sums[labels[p]] += line_w[p]
    if min(sums) != max(sums):
        continue
    lists = [[p for p in range(n) if labels[p] == j] for j in range(k)]
    if any(not lst for lst in lists):
        continue
    key = sorted(lists)
    if best is None or key < best:
        best = key
if best is None:
    print("NO")
else:
    answer = [0] * n
    for j, lst in enumerate(best):
        for p in lst:
            answer[order[p]] = j + 1
    print("YES")
    print(" ".join(map(str, answer)))
