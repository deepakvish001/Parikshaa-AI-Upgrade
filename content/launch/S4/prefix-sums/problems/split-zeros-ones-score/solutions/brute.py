import sys

# Plainly correct: try every divider p = 1 .. n - 1 and count both crates from scratch.
data = sys.stdin.read().split()
n, s = int(data[0]), data[1]
best, best_cut = -1, 0
for p in range(1, n):
    score = s[:p].count("0") + s[p:].count("1")
    if score > best:
        best, best_cut = score, p
print(best, best_cut)
