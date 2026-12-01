import sys
from bisect import bisect_left

# Bug: compares the 2 distances with < instead of <=, so on a tie the right value is taken
# first. The right value is the larger one, but the statement asks for the smaller one first:
# with 10 and 20 in the set, near 15 2 prints "20 10" instead of "10 20".
data = sys.stdin.buffer.read().split()
q = int(data[0])
vals = []
out = []
pos = 1
for _ in range(q):
    op = data[pos]
    x = int(data[pos + 1])
    if op == b"insert" or op == b"erase":
        pos += 2
        i = bisect_left(vals, x)
        found = i < len(vals) and vals[i] == x
        if op == b"insert" and not found:
            vals.insert(i, x)
        if op == b"erase" and found:
            vals.pop(i)
        continue
    k = int(data[pos + 2])
    pos += 3
    if not vals:
        out.append("NONE")
        continue
    a = bisect_left(vals, x) - 1
    b = a + 1
    got = []
    while len(got) < k and (a >= 0 or b < len(vals)):
        if b == len(vals) or (a >= 0 and x - vals[a] < vals[b] - x):
            got.append(vals[a])
            a -= 1
        else:
            got.append(vals[b])
            b += 1
    out.append(" ".join(map(str, got)))
sys.stdout.write("\n".join(out) + "\n")
