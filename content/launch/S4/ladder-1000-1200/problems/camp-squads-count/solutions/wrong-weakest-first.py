import sys

# Mistake: builds squads from the weakest player up. The first player of each squad is its
# weakest, so the squad waits until size * (that skill) >= x. Weak players then swallow
# strong ones that could have formed squads on their own.
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, x = int(data[pos]), int(data[pos + 1])
    pos += 2
    s = sorted(int(v) for v in data[pos:pos + n])
    pos += n
    squads, size, weakest = 0, 0, 0
    for v in s:
        if size == 0:
            weakest = v
        size += 1
        if size * weakest >= x:
            squads += 1
            size = 0
    out.append(squads)
print("\n".join(map(str, out)))
