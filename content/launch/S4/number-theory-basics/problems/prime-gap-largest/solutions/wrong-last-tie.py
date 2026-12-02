import sys

# Mistake: replaces the record on >= instead of >, so on a tie it keeps the LAST pair with the
# largest gap. For n = 20 the gaps 4 at (7, 11) and (13, 17) tie, and it prints "4 13 17".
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
gap_at = [0] * (N + 1)
from_at = [0] * (N + 1)
last, best, best_from = 0, 0, 0
for x in range(2, N + 1):
    if is_p[x]:
        if last > 0 and x - last >= best:
            best, best_from = x - last, last
        last = x
    gap_at[x] = best
    from_at[x] = best_from
out = []
for n in qs:
    out.append("-1" if gap_at[n] == 0 else f"{gap_at[n]} {from_at[n]} {from_at[n] + gap_at[n]}")
sys.stdout.write("\n".join(out) + "\n")
