import sys

# Wrong: in each round runs the stall that needs the LEAST money (it feels safe), instead of
# the most profitable stall among those she can start.
data = sys.stdin.buffer.read().split()
n, k, w = int(data[0]), int(data[1]), int(data[2])
c = [int(x) for x in data[3:3 + n]]
p = [int(x) for x in data[3 + n:3 + 2 * n]]
order = sorted(range(n), key=lambda i: (c[i], -p[i]))
for r in range(min(k, n)):
    i = order[r]
    if c[i] > w:
        break
    w += p[i]
print(w)
