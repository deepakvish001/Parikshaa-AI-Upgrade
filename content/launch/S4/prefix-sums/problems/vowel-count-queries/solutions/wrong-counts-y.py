import sys

# Bug: treats 'y' as a vowel. In this problem only a, e, i, o, u are gold; 'y' is black.
data = sys.stdin.buffer.read().split()
n, q = int(data[0]), int(data[1])
s = data[2].decode()
pre = [0] * (n + 1)
for i in range(1, n + 1):
    pre[i] = pre[i - 1] + (1 if s[i - 1] in "aeiouy" else 0)
out = []
for k in range(q):
    l, r = int(data[3 + 2 * k]), int(data[4 + 2 * k])
    out.append(pre[r] - pre[l - 1])
sys.stdout.write("\n".join(map(str, out)) + "\n")
