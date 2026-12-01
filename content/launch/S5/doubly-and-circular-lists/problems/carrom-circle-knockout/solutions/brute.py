import sys

# Brute force: keep the players still in the circle in a list, in seat order. Each round,
# check every one of them against its two neighbours in the list, then rebuild the list
# without the losers. O(players) per round.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    s = [0] + [int(x) for x in data[pos + 1:pos + 1 + n]]
    pos += 1 + n
    gone = [0] * (n + 1)
    alive = list(range(1, n + 1))
    rnd = 0
    while len(alive) >= 3:
        rnd += 1
        k = len(alive)
        losers = [alive[i] for i in range(k)
                  if s[alive[i]] < s[alive[i - 1]] and s[alive[i]] < s[alive[(i + 1) % k]]]
        if not losers:
            break
        for p in losers:
            gone[p] = rnd
        alive = [p for p in alive if not gone[p]]
    out.append(" ".join(map(str, gone[1:])))
print("\n".join(out))
