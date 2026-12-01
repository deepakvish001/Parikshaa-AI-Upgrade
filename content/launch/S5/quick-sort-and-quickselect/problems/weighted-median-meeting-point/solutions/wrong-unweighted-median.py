import sys

# Wrong: ignores the weights when choosing the point. It takes the median position of the
# houses (the lower middle one), as if every house had one person. A house with 10 people at
# the far end pulls the best point towards it, and this code does not see that.
data = sys.stdin.buffer.read().split()
n = int(data[0])
xs = [int(data[1 + 2 * i]) for i in range(n)]
ws = [int(data[2 + 2 * i]) for i in range(n)]
p = sorted(xs)[(n - 1) // 2]
print(p, sum(w * abs(x - p) for x, w in zip(xs, ws)))
