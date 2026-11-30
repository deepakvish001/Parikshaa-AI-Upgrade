import sys

# Mistake: adds h[i + 1] - h[i] without abs. Going down then counts as negative effort, the
# sum telescopes to h[r] - h[l], and a path that goes up and down looks almost free.
data = sys.stdin.buffer.read().split()
n, q = int(data[0]), int(data[1])
h = [0] + [int(x) for x in data[2:2 + n]]
pre = [0] * n
for i in range(1, n):
    pre[i] = pre[i - 1] + (h[i + 1] - h[i])
out = []
pos = 2 + n
for _ in range(q):
    l, r = int(data[pos]), int(data[pos + 1])
    pos += 2
    if l > r:
        l, r = r, l
    out.append(pre[r - 1] - pre[l - 1])
sys.stdout.write("\n".join(map(str, out)) + "\n")
