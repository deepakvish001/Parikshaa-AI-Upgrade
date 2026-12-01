import sys

# Bug: stitches the shortest orders first, as if every customer charged the same fine per hour.
# A long order with a huge fine should often go first.
data = sys.stdin.buffer.read().split()
n = int(data[0])
t = [int(v) for v in data[1:1 + n]]
w = [int(v) for v in data[1 + n:1 + 2 * n]]
clock = total = 0
for i in sorted(range(n), key=lambda i: t[i]):
    clock += t[i]
    total += w[i] * clock
print(total)
