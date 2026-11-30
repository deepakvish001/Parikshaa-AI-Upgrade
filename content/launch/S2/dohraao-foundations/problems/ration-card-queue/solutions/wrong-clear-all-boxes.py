import sys

# Wrong (too slow): after every day it walks all 10^6 + 1 boxes to set them to 0,
# so 2·10^4 tiny days cost about 2·10^10 steps.
data = sys.stdin.buffer.read().split()
MAX_CARD = 10**6
cnt = [0] * (MAX_CARD + 1)
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    cards = [int(x) for x in data[pos + 1:pos + 1 + n]]
    pos += 1 + n
    repeated = 0
    for card in cards:
        cnt[card] += 1
        if cnt[card] == 2:
            repeated += 1
    for v in range(MAX_CARD + 1):
        cnt[v] = 0
    out.append(str(repeated))
print("\n".join(out))
