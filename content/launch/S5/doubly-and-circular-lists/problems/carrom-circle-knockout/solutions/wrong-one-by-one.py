import sys

# Wrong: removes losers one at a time while it walks round the circle, so a player checked
# later in the same round already sees the NEW neighbours. The rule says everybody in a
# round is judged against the neighbours at the START of the round.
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
    alive = n
    rnd = 0
    while alive >= 3:
        rnd += 1
        removed = False
        for p in range(1, n + 1):
            if gone[p] or alive < 3:
                continue
            if s[p] < s[prv[p]] and s[p] < s[nxt[p]]:
                gone[p] = rnd
                nxt[prv[p]] = nxt[p]
                prv[nxt[p]] = prv[p]
                alive -= 1
                removed = True
        if not removed:
            break
    out.append(" ".join(map(str, gone[1:])))
print("\n".join(out))
