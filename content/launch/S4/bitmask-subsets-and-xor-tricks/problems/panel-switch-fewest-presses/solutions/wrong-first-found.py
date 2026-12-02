import sys

# Wrong: stores, for each pattern, the first group of switches that makes it (in mask order),
# not the smallest group. Mask 3 = {0, 1} comes before mask 4 = {2}, even if switch 2 alone works.
data = sys.stdin.buffer.read().split()
n, m, q = int(data[0]), int(data[1]), int(data[2])
s = [int(x) for x in data[3:3 + n]]
N = 1 << n
xr = [0] * N
best = [-1] * (1 << m)
best[0] = 0
for mask in range(1, N):
    low = mask & -mask
    xr[mask] = xr[mask ^ low] ^ s[low.bit_length() - 1]
    if best[xr[mask]] < 0:
        best[xr[mask]] = bin(mask).count("1")
out = [best[int(t)] for t in data[3 + n:3 + n + q]]
print("\n".join(map(str, out)))
