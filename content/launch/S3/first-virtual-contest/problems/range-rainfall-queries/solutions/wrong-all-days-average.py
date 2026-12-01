import sys

# Contest mistake: divides by all r - l + 1 days, dry days included, although the
# statement asks for the average over the wet days only.
data = sys.stdin.buffer.read().split()
n, q = int(data[0]), int(data[1])
pre = [0] * (n + 1)
for i in range(1, n + 1):
    pre[i] = pre[i - 1] + int(data[1 + i])
pos = 2 + n
out = []
for _ in range(q):
    l, r = int(data[pos]), int(data[pos + 1])
    pos += 2
    total = pre[r] - pre[l - 1]
    out.append(f"{total} {total // (r - l + 1)}")
sys.stdout.write("\n".join(out) + "\n")
