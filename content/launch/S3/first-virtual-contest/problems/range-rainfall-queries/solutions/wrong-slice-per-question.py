import sys

# Contest mistake: answers every question by slicing the days l..r again.
# Correct, but O(n * q): long questions over 10^5 days are far too slow.
data = sys.stdin.buffer.read().split()
n, q = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
pos = 2 + n
out = []
for _ in range(q):
    l, r = int(data[pos]), int(data[pos + 1])
    pos += 2
    part = a[l - 1:r]
    total = sum(part)
    days = len(part) - part.count(0)
    out.append(f"{total} {total // days if days else 0}")
sys.stdout.write("\n".join(out) + "\n")
