import sys


# Wrong: starts the highest reading at 0 instead of at the first reading.
# When every reading is below 0, hi stays 0 and the swing comes out too big.
def solve(data, pos, out):
    n = int(data[pos])
    hi = 0
    lo = 100
    for k in range(n):
        x = int(data[pos + 1 + k])
        if x > hi:
            hi = x
        if x < lo:
            lo = x
    out.append(str(hi - lo))
    return pos + 1 + n


data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    pos = solve(data, pos, out)
print("\n".join(out))
