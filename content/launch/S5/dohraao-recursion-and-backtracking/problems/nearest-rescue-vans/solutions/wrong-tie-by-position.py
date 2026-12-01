import sys

# Wrong: on a tie in distance it sends the van with the smaller position (further west),
# not the van with the smaller number.
data = sys.stdin.read().split()
n, k, x = int(data[0]), int(data[1]), int(data[2])
p = [int(v) for v in data[3:3 + n]]
order = sorted(range(n), key=lambda i: (abs(p[i] - x), p[i]))
print(order[k - 1] + 1, sum(abs(p[i] - x) for i in order[:k]))
