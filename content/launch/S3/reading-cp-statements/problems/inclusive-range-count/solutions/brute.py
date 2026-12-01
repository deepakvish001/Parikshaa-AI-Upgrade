import sys

# Plainly correct: look at every ticket number from l to r, both included, and test
# it directly. Only for tests where every r - l is small.
data = sys.stdin.read().split()
q, k, a, b = int(data[0]), int(data[1]), int(data[2]), int(data[3])
pos = 4
lines = []
for _ in range(q):
    l, r = int(data[pos]), int(data[pos + 1])
    pos += 2
    sealed = 0
    kept = 0
    x = l
    while x <= r:
        if x % k == 0:
            sealed += 1
        if x % a != 0 and x % b != 0:
            kept += 1
        x += 1
    lines.append(f"{sealed} {kept}")
print("\n".join(lines))
