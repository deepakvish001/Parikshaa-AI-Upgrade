import sys

# Plainly correct: try every number q of k-coins from 0 to x // k; when the rest is even,
# the 2-rupee coins cover it. Keep the fewest coins, or -1 if no q works. Only for small x / k.
data = sys.stdin.read().split()
t = int(data[0])
lines = []
for c in range(t):
    x, k = int(data[1 + 2 * c]), int(data[2 + 2 * c])
    best = -1
    for q in range(x // k + 1):
        rest = x - q * k
        if rest % 2 == 0:
            coins = q + rest // 2
            if best == -1 or coins < best:
                best = coins
    lines.append(str(best))
print("\n".join(lines))
