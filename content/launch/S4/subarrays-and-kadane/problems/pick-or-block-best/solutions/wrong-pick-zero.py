import sys

# Mistake: for (a) it just adds the positive scores. When no score is positive the sum stays 0,
# but the coach must pick at least 1 round, so the answer is the best single score, not 0.
data = sys.stdin.buffer.read().split()
n = int(data[0])
v = [int(x) for x in data[1:1 + n]]
pick = sum(x for x in v if x > 0)
cur = best = v[0]
for x in v[1:]:
    cur = max(x, cur + x)
    best = max(best, cur)
print(pick, best)
