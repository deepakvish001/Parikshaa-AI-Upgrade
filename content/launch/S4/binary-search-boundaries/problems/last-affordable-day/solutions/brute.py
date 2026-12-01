import sys

# Plainly correct: for every budget, check every day and keep the last one whose price is at most the budget.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
p = [int(v) for v in data[2:2 + n]]
out = []
for k in range(q):
    b = int(data[2 + n + k])
    day = 0
    for i in range(n):
        if p[i] <= b:
            day = i + 1
    out.append(str(day))
print("\n".join(out))
