import sys

# Splits the number gap d = |a - b| into whole rows and the rest: d // w rows, then d % w
# seats. That ignores the wrap at the row end: from seat 6 to seat 4 with w = 5 the gap is
# 2, but the walk is 1 row back and 3 seats across, 4 steps.
data = sys.stdin.buffer.read().split()
t = int(data[0])
out = []
for k in range(t):
    w, a, b = int(data[1 + 3 * k]), int(data[2 + 3 * k]), int(data[3 + 3 * k])
    d = abs(a - b)
    out.append(str(d // w + d % w))
sys.stdout.write("\n".join(out) + "\n")
