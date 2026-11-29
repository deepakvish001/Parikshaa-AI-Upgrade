import sys

# Wrong: adds 1 for every card after the first copy, so a number seen 3 times counts as 2 repeats, not 1.
data = sys.stdin.buffer.read().split()
cnt = [0] * (10**6 + 1)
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
        if cnt[card] >= 2:
            repeated += 1
    for card in cards:
        cnt[card] = 0
    out.append(str(repeated))
print("\n".join(out))
