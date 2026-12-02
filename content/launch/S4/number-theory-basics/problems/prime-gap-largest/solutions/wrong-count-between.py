import sys

# Mistake: measures a gap as the count of numbers strictly between the 2 primes, r - p - 1,
# instead of the distance r - p. The pair is found right, but every printed gap is 1 too small.
data = sys.stdin.buffer.read().split()
q = int(data[0])
qs = [int(x) for x in data[1:1 + q]]
N = max(max(qs), 2)
is_p = bytearray([1]) * (N + 1)
is_p[0] = is_p[1] = 0
p = 2
while p * p <= N:
    if is_p[p]:
        is_p[p * p::p] = bytes(len(range(p * p, N + 1, p)))
    p += 1
gap_at = [-1] * (N + 1)
from_at = [0] * (N + 1)
last, best, best_from = 0, -1, 0
for x in range(2, N + 1):
    if is_p[x]:
        if last > 0 and x - last - 1 > best:
            best, best_from = x - last - 1, last
        last = x
    gap_at[x] = best
    from_at[x] = best_from
out = []
for n in qs:
    out.append("-1" if gap_at[n] < 0 else f"{gap_at[n]} {from_at[n]} {from_at[n] + gap_at[n] + 1}")
sys.stdout.write("\n".join(out) + "\n")
