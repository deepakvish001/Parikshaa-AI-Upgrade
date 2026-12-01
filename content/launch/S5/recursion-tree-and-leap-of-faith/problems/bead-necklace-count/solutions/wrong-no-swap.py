import sys

sys.setrecursionlimit(10000)


# Wrong: treats flip as "reverse" only and forgets that R and G swap. So the first q beads of
# the second half are taken to hold as many R as the last q beads of N(k - 1):
# R(N(k - 1)) - red_prefix(k - 1, 2^k - 1 - p). They hold that many G instead.
def red_prefix(k, p):
    if k == 1:
        return p
    mid = 1 << (k - 1)
    if p < mid:
        return red_prefix(k - 1, p)
    full = 1 if k == 2 else (1 << (k - 2)) - 1  # R beads in all of N(k - 1): this part is right
    return full + (full - red_prefix(k - 1, (1 << k) - 1 - p))


data = sys.stdin.read().split()
t = int(data[0])
out = []
for i in range(t):
    out.append(str(red_prefix(int(data[1 + 2 * i]), int(data[2 + 2 * i]))))
print("\n".join(out))
