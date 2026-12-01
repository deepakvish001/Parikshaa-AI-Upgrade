import sys

# Plainly correct: try striking out every day, join the rest, and measure the longest run of 1s.
data = sys.stdin.read().split()
n = int(data[0])
s = data[1]
best = 0
for i in range(n):
    rest = s[:i] + s[i + 1:]
    best = max(best, max(len(run) for run in rest.split("0")))
print(best)
