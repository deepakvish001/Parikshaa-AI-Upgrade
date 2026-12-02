import sys

# Bug: treats every change of the board as a new biggest ticket (q[i] != q[i - 1]) and never
# checks that the board goes up. When the board falls, the "jump" places a ticket that is not
# the biggest so far, and later the same ticket can be drawn twice; the answer was -1.
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for c in range(t):
    n = int(data[pos])
    q = [int(x) for x in data[pos + 1:pos + 1 + n]]
    pos += 1 + n
    is_rec = [False] * (n + 2)
    for i in range(n):
        if i == 0 or q[i] != q[i - 1]:
            is_rec[q[i]] = True
    p = []
    v = 1
    for i in range(n):
        if i == 0 or q[i] != q[i - 1]:
            p.append(q[i])
            continue
        while v <= n and is_rec[v]:
            v += 1
        if v >= q[i]:
            p = None
            break
        p.append(v)
        v += 1
    out.append("-1" if p is None else " ".join(map(str, p)))
sys.stdout.write("\n".join(out) + "\n")
