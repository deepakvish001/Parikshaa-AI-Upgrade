import sys

# Wrong: forgets the rule "a round happens only when at least 3 players are left". With two
# players left, each is the other's neighbour on both sides, so the lower one "loses" too.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    s = [0] + [int(x) for x in data[pos + 1:pos + 1 + n]]
    pos += 1 + n
    nxt = [0] + [p % n + 1 for p in range(1, n + 1)]
    prv = [0] + [(p - 2) % n + 1 for p in range(1, n + 1)]
    gone = [0] * (n + 1)
    seen = [0] * (n + 1)
    cand = list(range(1, n + 1))
    rnd = 0
    while cand:
        rnd += 1
        losers = []
        for p in cand:
            if gone[p] or seen[p] == rnd:
                continue
            seen[p] = rnd
            if s[p] < s[prv[p]] and s[p] < s[nxt[p]]:
                losers.append(p)
        cand = []
        for p in losers:
            gone[p] = rnd
            left, right = prv[p], nxt[p]
            nxt[left] = right
            prv[right] = left
            cand += [left, right]
    out.append(" ".join(map(str, gone[1:])))
print("\n".join(out))
