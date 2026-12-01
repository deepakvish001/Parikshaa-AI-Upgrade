import sys

# Mistake: it waits until the train is strictly past the post (f(t) > T), so when the train is exactly
# at the post on a whole second it answers 1 second too late.
data = sys.stdin.buffer.read().split()
a, b, q = int(data[0]), int(data[1]), int(data[2])
out = []
for k in range(3, 3 + q):
    T = int(data[k])
    lo, hi = 0, min(T, 10**9)
    while lo < hi:
        mid = lo + (hi - lo) // 2
        if a * mid * mid + b * mid > T:
            hi = mid
        else:
            lo = mid + 1
    out.append(lo)
sys.stdout.write("\n".join(map(str, out)) + "\n")
