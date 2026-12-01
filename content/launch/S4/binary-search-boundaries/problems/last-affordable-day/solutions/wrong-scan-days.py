import sys

# Mistake: walks from day 1 while the price is still within the budget. Correct, but a budget that covers every
# day walks all n days, so 5 * 10^4 such budgets cost about 2.5 * 10^9 steps.
data = sys.stdin.buffer.read().split()
n, q = int(data[0]), int(data[1])
p = [int(v) for v in data[2:2 + n]]
out = []
for k in range(q):
    b = int(data[2 + n + k])
    day = 0
    while day < n and p[day] <= b:
        day += 1
    out.append(str(day))
print("\n".join(out))
