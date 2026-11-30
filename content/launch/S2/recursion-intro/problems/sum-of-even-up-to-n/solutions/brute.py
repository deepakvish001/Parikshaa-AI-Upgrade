import sys

# Brute force: a plain loop over every number from 1 to n, keeping the even ones.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    n = int(data[1 + k])
    total = 0
    for x in range(1, n + 1):
        if x % 2 == 0:
            total += x
    out.append(str(total))
print("\n".join(out))
