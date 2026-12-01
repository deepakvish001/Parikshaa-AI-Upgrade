import sys

# Mistake: treats k as if it were k % n, so the full laps are never paid for.
data = sys.stdin.buffer.read().split()
n, q = int(data[0]), int(data[1])
pre = [0]
for i in range(n):
    pre.append(pre[-1] + int(data[2 + i]))
out = []
for j in range(q):
    s, k = int(data[2 + n + 2 * j]), int(data[3 + n + 2 * j])
    rem = k % n
    e = s + rem - 1
    if e <= n:
        out.append(pre[e] - pre[s - 1])
    else:
        out.append(pre[n] - pre[s - 1] + pre[e - n])
sys.stdout.write("\n".join(map(str, out)) + "\n")
