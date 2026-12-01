import sys

# Mistake: it uses the "first true" form for r * r >= x and prints that r. On a perfect square it is
# right, but for every other x it prints the side of the next square up, which needs too many diyas.
data = sys.stdin.buffer.read().split()
q = int(data[0])
out = []
for k in range(1, q + 1):
    x = int(data[k])
    lo, hi, r = 0, min(x, 10**9), 0
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if mid * mid >= x:
            r = mid
            hi = mid - 1
        else:
            lo = mid + 1
    out.append(r)
sys.stdout.write("\n".join(map(str, out)) + "\n")
