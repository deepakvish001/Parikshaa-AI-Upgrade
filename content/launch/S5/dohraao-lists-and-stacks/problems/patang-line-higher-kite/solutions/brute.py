import sys

# Brute force: for each kite, walk along the string from it until a strictly higher kite comes.
data = sys.stdin.read().split()
n, head = int(data[0]), int(data[1])
nxt = [0] + [int(v) for v in data[2:2 + n]]
h = [0] + [int(v) for v in data[2 + n:2 + 2 * n]]
gap = [0] * (n + 1)
for k in range(1, n + 1):
    steps, j = 1, nxt[k]
    while j != 0:
        if h[j] > h[k]:
            gap[k] = steps
            break
        steps += 1
        j = nxt[j]
print(" ".join(map(str, gap[1:])))
