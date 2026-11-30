import sys

# Plainly correct: for every budget, try every venue with every caterer and count the pairs
# whose total is at most the budget. O(q * n * m), for the small tests only.
data = sys.stdin.read().split()
n, m, q = int(data[0]), int(data[1]), int(data[2])
A = [int(x) for x in data[3:3 + n]]
B = [int(x) for x in data[3 + n:3 + n + m]]
budgets = [int(x) for x in data[3 + n + m:3 + n + m + q]]
out = []
for t in budgets:
    out.append(str(sum(1 for a in A for b in B if a + b <= t)))
print("\n".join(out))
