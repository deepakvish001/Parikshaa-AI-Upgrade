import sys

# Mistake: takes the partner remainder as k - r. For r = 0 that is k, which is never a
# remainder, so 2 multiples of k are never paired.
data = sys.stdin.buffer.read().split()
n, k = int(data[0]), int(data[1])
cnt = {}
pairs = 0
for x in data[2:2 + n]:
    r = int(x) % k
    pairs += cnt.get(k - r, 0)
    cnt[r] = cnt.get(r, 0) + 1
print(pairs)
