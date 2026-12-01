import sys

# Mistake: it searches r from 0 upwards on x itself and forgets that a negative number can be a cube,
# so every negative x, even -8 = (-2)^3, gets NO.
data = sys.stdin.buffer.read().split()
q = int(data[0])
out = []
for k in range(1, q + 1):
    x = int(data[k])
    lo, hi = 0, max(0, min(x, 10**6))
    while lo < hi:
        mid = lo + (hi - lo) // 2
        if mid * mid * mid >= x:
            hi = mid
        else:
            lo = mid + 1
    out.append(str(lo) if lo * lo * lo == x else "NO")
sys.stdout.write("\n".join(out) + "\n")
