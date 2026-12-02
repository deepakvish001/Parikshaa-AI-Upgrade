import sys

# Bug: writes max instead of min in the bound, so it almost never prints -1. For an impossible
# case it still builds runs: the first run gets a length of 0 or less, and the printed string
# is too short or has the wrong counts.
data = sys.stdin.buffer.read().split()
t = int(data[0])
out = []
for c in range(t):
    a, b, x = int(data[1 + 3 * c]), int(data[2 + 3 * c]), int(data[3 + 3 * c])
    if x > 2 * max(a, b):
        out.append("-1")
        continue
    big, small, p, q = ("0", "1", a, b) if a >= b else ("1", "0", b, a)
    runs = x + 1
    nbig, nsmall = (runs + 1) // 2, runs // 2
    s = []
    for j in range(runs):
        if j % 2 == 0:
            s.append(big * (p - (nbig - 1) if j == 0 else 1))
        else:
            s.append(small * (q - (nsmall - 1) if j == 1 else 1))
    out.append("".join(s))
sys.stdout.write("\n".join(out) + "\n")
