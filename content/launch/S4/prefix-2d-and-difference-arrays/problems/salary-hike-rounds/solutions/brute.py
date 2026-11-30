import sys

# Plainly correct: apply every round to every worker in its range, one by one, then scan for
# the largest pay from worker 1 up, keeping the first one on a tie.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
pay = [0] + [int(t) for t in data[2:2 + n]]
pos = 2 + n
for _ in range(q):
    l, r, x = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
    pos += 3
    for i in range(l, r + 1):
        pay[i] += x
best = max(pay[1:])
print(best, pay.index(best, 1))
