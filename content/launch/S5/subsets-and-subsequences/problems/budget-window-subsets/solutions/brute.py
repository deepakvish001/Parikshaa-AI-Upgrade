import sys

# Brute force: every mask 1 .. 2^n - 1 is one non-empty pick; add up its lots.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, low, high = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
    pos += 3
    prices = [int(x) for x in data[pos:pos + n]]
    pos += n
    ways = 0
    for m in range(1, 1 << n):
        s = sum(prices[i] for i in range(n) if m >> i & 1)
        if low <= s <= high:
            ways += 1
    out.append(str(ways))
print("\n".join(out))
