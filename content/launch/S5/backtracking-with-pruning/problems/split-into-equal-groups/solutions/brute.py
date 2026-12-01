import sys
from itertools import product

# Brute force: try every list of group numbers along the heaviest-first line, in dictionary order,
# and stop at the first one where every group has the same total. k^n lists in the worst case.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
w = [int(x) for x in data[2:2 + n]]
order = sorted(range(n), key=lambda i: (-w[i], i))
answer = None
for labels in product(range(1, k + 1), repeat=n):
    sums = [0] * (k + 1)
    for p in range(n):
        sums[labels[p]] += w[order[p]]
    if all(s == sums[1] for s in sums[1:]):
        answer = [0] * n
        for p in range(n):
            answer[order[p]] = labels[p]
        break
if answer is None:
    print("NO")
else:
    print("YES")
    print(" ".join(map(str, answer)))
