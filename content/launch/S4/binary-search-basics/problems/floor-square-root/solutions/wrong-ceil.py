import sys

# Mistake: it searches for the first r with r * r >= x and prints that r. On a perfect square it is
# right, but for every other x it prints the side of the next square up, which needs too many diyas.
data = sys.stdin.buffer.read().split()
q = int(data[0])
out = []
for k in range(1, q + 1):
    x = int(data[k])
    lo, hi = 0, min(x, 10**9) + 1
    while lo < hi:
        mid = lo + (hi - lo) // 2
        if mid * mid >= x:
            hi = mid
        else:
            lo = mid + 1
    out.append(lo)
sys.stdout.write("\n".join(map(str, out)) + "\n")
