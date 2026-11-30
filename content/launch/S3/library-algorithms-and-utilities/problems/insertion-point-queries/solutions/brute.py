import sys

# Plainly correct: the insertion point before every copy of x is the number of scores below x,
# and x is present if any score equals it.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
a = [int(v) for v in data[2:2 + n]]
lines = []
for j in range(q):
    x = int(data[2 + n + j])
    below = sum(1 for v in a if v < x)
    lines.append(f"{below} {'YES' if x in a else 'NO'}")
print("\n".join(lines))
