import sys

# Pairs every bundle on its own: a // 2 pairs and a % 2 single socks per bundle.
# It forgets that 2 bundles of the same colour can share their single socks.
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    pos += 1
    pairs = extra = 0
    for _ in range(n):
        a = int(data[pos + 1])
        pos += 2
        pairs += a // 2
        extra += a % 2
    out.append(f"{pairs} {extra}")
sys.stdout.write("\n".join(out) + "\n")
