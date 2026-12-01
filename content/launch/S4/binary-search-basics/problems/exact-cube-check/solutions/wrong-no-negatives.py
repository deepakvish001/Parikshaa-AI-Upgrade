import sys

# Mistake: it searches r from 0 upwards on x itself and forgets that a negative number can be a cube,
# so every negative x, even -8 = (-2)^3, gets NO.
data = sys.stdin.buffer.read().split()
q = int(data[0])
out = []
for k in range(1, q + 1):
    x = int(data[k])
    lo, hi = 0, min(x, 10**6)
    ans = "NO"
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        cube = mid * mid * mid
        if cube == x:
            ans = str(mid)
            break
        if cube < x:
            lo = mid + 1
        else:
            hi = mid - 1
    out.append(ans)
sys.stdout.write("\n".join(out) + "\n")
