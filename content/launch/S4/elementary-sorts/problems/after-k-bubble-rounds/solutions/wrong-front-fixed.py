import sys

# Mistake: "each pass only carries the largest weight to the end, the rest stays put". So it
# moves the k largest weights to the end in order and keeps the others in their old order.
# But a pass also moves every smaller weight it passes 1 place to the left.
data = sys.stdin.buffer.read().split()
n, k = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
k = min(k, n)
order = sorted(range(n), key=lambda i: (a[i], i))
big = set(order[n - k:])
rest = [a[i] for i in range(n) if i not in big]
print(" ".join(map(str, rest + [a[i] for i in order[n - k:]])))
