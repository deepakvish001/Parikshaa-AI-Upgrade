import sys

data = sys.stdin.buffer.read().split()
n, q = int(data[0]), int(data[1])
seen = set()
pos = 2
for _ in range(n):
    # BUG: the 2 numbers are glued with no separator, so (1, 23) and (12, 3) both become "123".
    seen.add(data[pos].decode() + data[pos + 1].decode())
    pos += 2
out = []
for _ in range(q):
    key = data[pos].decode() + data[pos + 1].decode()
    pos += 2
    out.append("YES" if key in seen else "NO")
sys.stdout.write("\n".join(out) + "\n")
