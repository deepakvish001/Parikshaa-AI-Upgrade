import sys

# Mistake: marks which lengths are present (a set) instead of counting them. 2 equal lengths v
# then look like 1 multiple of v, so the pair with gcd v is never found.
data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
M = max(a)
present = [0] * (M + 1)
for v in a:
    present[v] = 1
best = 1
for d in range(M, 0, -1):
    if sum(present[d::d]) >= 2:
        best = d
        break
first = [i + 1 for i in range(n) if a[i] % best == 0][:2]
print(best, first[0], first[1])
