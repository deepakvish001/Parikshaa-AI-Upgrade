import sys

# Plainly correct for small n: f[mask] = the most ready squads that can be made from the
# players in mask. The lowest player in mask is either left out, or put in some squad sub
# (a subset of mask that contains it); a squad is ready when len * min skill >= x. O(3^n).
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
for _ in range(t):
    n, x = int(data[pos]), int(data[pos + 1])
    pos += 2
    s = [int(v) for v in data[pos:pos + n]]
    pos += n
    full = (1 << n) - 1
    ready = [False] * (full + 1)
    for m in range(1, full + 1):
        members = [s[i] for i in range(n) if m >> i & 1]
        ready[m] = len(members) * min(members) >= x
    f = [0] * (full + 1)
    for mask in range(1, full + 1):
        low = mask & -mask
        best = f[mask ^ low]
        rest = mask ^ low
        sub = rest
        while True:
            team = sub | low
            if ready[team]:
                best = max(best, f[mask ^ team] + 1)
            if sub == 0:
                break
            sub = (sub - 1) & rest
        f[mask] = best
    print(f[full])
