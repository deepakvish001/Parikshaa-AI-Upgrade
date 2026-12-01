import sys

# Mistake: assumes l <= r. When the walk goes down (l > r), pre[r - 1] - pre[l - 1] is the right
# size but negative, so it prints a negative effort.
data = sys.stdin.buffer.read().split()
n, q = int(data[0]), int(data[1])
h = [0] + [int(x) for x in data[2:2 + n]]
pre = [0] * n
for i in range(1, n):
    pre[i] = pre[i - 1] + abs(h[i + 1] - h[i])
out = []
pos = 2 + n
for _ in range(q):
    l, r = int(data[pos]), int(data[pos + 1])
    pos += 2
    out.append(pre[r - 1] - pre[l - 1])
sys.stdout.write("\n".join(map(str, out)) + "\n")
