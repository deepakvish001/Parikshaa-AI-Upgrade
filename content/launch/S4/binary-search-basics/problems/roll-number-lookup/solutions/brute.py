import sys

# Brute force: walk the seats from the first one until the roll is found.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
r = [int(v) for v in data[2:2 + n]]
out = []
for k in range(q):
    x = int(data[2 + n + k])
    pos = -1
    for i in range(n):
        if r[i] == x:
            pos = i + 1
            break
    out.append(str(pos))
print("\n".join(out))
