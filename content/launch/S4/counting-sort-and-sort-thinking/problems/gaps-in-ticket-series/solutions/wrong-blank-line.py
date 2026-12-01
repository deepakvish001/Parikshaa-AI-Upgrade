import sys

# Mistake: when nothing is missing it prints an empty line instead of NONE.
data = sys.stdin.buffer.read().split()
n = int(data[0])
t = sorted(int(x) for x in data[1:1 + n])
out = []
for i in range(1, n):
    out.extend(range(t[i - 1] + 1, t[i]))
print(" ".join(map(str, out)))
