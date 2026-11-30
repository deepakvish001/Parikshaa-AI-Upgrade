import sys

# Brute force: for every pair of readings, look at their difference and keep the biggest one.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    temps = [int(x) for x in data[pos + 1: pos + 1 + n]]
    pos += 1 + n
    best = 0
    for i in range(n):
        for j in range(n):
            best = max(best, temps[i] - temps[j])
    out.append(str(best))
print("\n".join(out))
