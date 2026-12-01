import sys

# Plainly correct: try every pair buy < sell in order (buy first, then sell) and keep a
# pair only if its profit is strictly larger than the best so far. Pairs are visited in
# order of (buy, sell), so the first best pair is kept. No trade with profit > 0: 0 0 0.
data = sys.stdin.read().split()
n = int(data[0])
p = [int(x) for x in data[1:1 + n]]
best, buy, sell = 0, 0, 0
for i in range(n):
    for j in range(i + 1, n):
        if p[j] - p[i] > best:
            best, buy, sell = p[j] - p[i], i + 1, j + 1
print(best, buy, sell)
