import sys

# Plainly correct without the "k in a row" idea: try every student as the shortest one in the team.
# The best team with that shortest student takes the k - 1 smallest heights that are at least as tall
# (the student themself is one of the heights >= h[i]), so its tallest is the k-th smallest of them.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
h = [int(x) for x in data[2:2 + n]]
best = None
for i in range(n):
    taller = sorted(x for x in h if x >= h[i])
    if len(taller) >= k:
        diff = taller[k - 1] - h[i]
        if best is None or diff < best:
            best = diff
print(best)
