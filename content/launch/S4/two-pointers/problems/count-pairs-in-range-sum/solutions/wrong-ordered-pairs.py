import sys
from bisect import bisect_left, bisect_right

# Bug: for every plot i it counts the partners j != i with L <= a[i] + a[j] <= R by binary search.
# That counts each pair twice, once from each end ((i, j) and (j, i)), and the answer is never halved.
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, L, R = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
    pos += 3
    a = sorted(map(int, data[pos:pos + n]))
    pos += n
    cnt = 0
    for v in a:
        cnt += bisect_right(a, R - v) - bisect_left(a, L - v)
        if L <= 2 * v <= R:
            cnt -= 1   # do not pair a plot with itself
    out.append(cnt)
sys.stdout.write("\n".join(map(str, out)) + "\n")
