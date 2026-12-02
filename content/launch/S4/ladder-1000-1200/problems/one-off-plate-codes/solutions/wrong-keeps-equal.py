import sys

# Mistake: adds up the matching pairs for every hidden place and stops there. 2 equal codes match
# whichever place is hidden, so every pair of equal codes is counted L times, though they differ
# in 0 places, not 1.
data = sys.stdin.buffer.read().split()
n, L = int(data[0]), int(data[1])
codes = [x.decode() for x in data[2:2 + n]]
total = 0
for p in range(L):
    cnt = {}
    for c in codes:
        key = c[:p] + "*" + c[p + 1:]
        cnt[key] = cnt.get(key, 0) + 1
    total += sum(k * (k - 1) // 2 for k in cnt.values())
print(total)
