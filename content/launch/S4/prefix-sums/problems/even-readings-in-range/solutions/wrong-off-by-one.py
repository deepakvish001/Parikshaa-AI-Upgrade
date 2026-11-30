import sys

# Bug: the flags and the prefix counts are right, but the answer pre[r] - pre[l] leaves
# hour l out of every range.
data = sys.stdin.buffer.read().split()
n, q = int(data[0]), int(data[1])
pre = [0] * (n + 1)
for i in range(1, n + 1):
    pre[i] = pre[i - 1] + (1 if int(data[1 + i]) % 2 == 0 else 0)
out = []
pos = 2 + n
for _ in range(q):
    l, r = int(data[pos]), int(data[pos + 1])
    pos += 2
    out.append(pre[r] - pre[l])
sys.stdout.write("\n".join(map(str, out)) + "\n")
