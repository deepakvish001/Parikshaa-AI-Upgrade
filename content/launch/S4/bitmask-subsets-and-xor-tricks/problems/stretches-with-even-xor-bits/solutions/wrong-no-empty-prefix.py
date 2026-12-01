import sys

# Bug: counts the prefixes p[l + 1..r + 1] only and leaves out p[l], the prefix just before
# wagon l. Every stretch that starts at wagon l itself is lost.
data = sys.stdin.buffer.read().split()
n, q = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
p = [0] * (n + 1)
cz = [0] * (n + 2)
cz[1] = 1
for i in range(n):
    p[i + 1] = p[i] ^ (bin(a[i]).count("1") & 1)
    cz[i + 2] = cz[i + 1] + (1 - p[i + 1])
out = []
pos = 2 + n
for _ in range(q):
    l, r = int(data[pos]), int(data[pos + 1])
    pos += 2
    m = r - l + 1
    z = cz[r + 2] - cz[l + 1]
    o = m - z
    out.append(f"{z * (z - 1) // 2 + o * (o - 1) // 2} {z * o}")
sys.stdout.write("\n".join(out) + "\n")
