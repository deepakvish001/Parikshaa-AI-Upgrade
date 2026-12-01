import sys

# Plainly correct: try every length from the longest coil down to 1 and stop at the first one
# that gives at least k pieces. If none does, the answer is 0.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
L = [int(x) for x in data[2:2 + n]]
ans = 0
for x in range(max(L), 0, -1):
    if sum(v // x for v in L) >= k:
        ans = x
        break
print(ans)
