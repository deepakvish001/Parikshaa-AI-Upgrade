import sys

# WRONG: the 2 cheapest items, without looking at the stalls at all.
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    a = sorted(int(x) for x in data[pos + 1:pos + 1 + n])
    pos += 1 + 2 * n
    out.append(str(a[0] + a[1]) if n >= 2 else "-1")
sys.stdout.write("\n".join(out) + "\n")
