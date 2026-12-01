import sys

# Plainly correct: for each customer, keep only the sticks that fit, then try every 3 of them.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
a = [int(t) for t in data[2:2 + n]]
out = []
for k in range(q):
    x = int(data[2 + n + k])
    s = sorted(v for v in a if v <= x)
    best = 0
    m = len(s)
    for i in range(m):
        for j in range(i + 1, m):
            for t in range(j + 1, m):
                if s[i] + s[j] > s[t]:
                    best = max(best, s[i] + s[j] + s[t])
    out.append(best)
print("\n".join(map(str, out)))
