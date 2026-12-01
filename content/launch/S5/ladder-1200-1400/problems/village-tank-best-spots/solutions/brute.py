import sys

# On each axis, try the coordinate of every house as the tank coordinate (a best range always
# starts and ends at house coordinates), then count the whole numbers in the best range.
data = sys.stdin.read().split()
n = int(data[0])
xs = [int(data[1 + 2 * i]) for i in range(n)]
ys = [int(data[2 + 2 * i]) for i in range(n)]


def axis(a):
    costs = {c: sum(abs(v - c) for v in a) for c in set(a)}
    best = min(costs.values())
    good = [c for c, s in costs.items() if s == best]
    return best, max(good) - min(good) + 1


cx, wx = axis(xs)
cy, wy = axis(ys)
print(cx + cy, wx * wy)
