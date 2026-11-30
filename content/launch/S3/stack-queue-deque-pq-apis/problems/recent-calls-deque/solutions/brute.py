import sys

# Plainly correct: for every call, look at all calls so far and count those with a time in
# [t - W + 1, t]. O(n^2), fine for the small tests.
data = sys.stdin.read().split()
n, w = int(data[0]), int(data[1])
times = [int(x) for x in data[2:2 + n]]
lines = []
for i in range(n):
    t = times[i]
    lines.append(str(sum(1 for j in range(i + 1) if t - w + 1 <= times[j] <= t)))
print("\n".join(lines))
