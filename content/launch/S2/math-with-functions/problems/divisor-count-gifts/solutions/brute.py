import sys

# Brute force: try every box size from 1 to n and count the ones that divide n.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    n = int(data[1 + k])
    count = 0
    for size in range(1, n + 1):
        if n % size == 0:
            count += 1
    out.append(str(count))
print("\n".join(out))
