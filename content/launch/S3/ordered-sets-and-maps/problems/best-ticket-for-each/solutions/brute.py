import sys

# Plainly correct: serve the families in the rule's order (larger family first, then the one
# that wrote earlier) and, for each, look at every room. O(n * m), for the small tests only.
data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
p = [int(data[2 + 2 * i]) for i in range(n)]
c = [int(data[3 + 2 * i]) for i in range(n)]
base = 2 + 2 * n
b = [int(data[base + 2 * j]) for j in range(m)]
s = [int(data[base + 1 + 2 * j]) for j in range(m)]
taken = [False] * n
ans = [-1] * m
for j in sorted(range(m), key=lambda j: (-s[j], j)):
    best = -1
    for i in range(n):
        if not taken[i] and c[i] >= s[j] and p[i] <= b[j]:
            if best == -1 or p[i] > p[best]:
                best = i
    if best != -1:
        taken[best] = True
        ans[j] = best + 1
print("\n".join(map(str, ans)))
