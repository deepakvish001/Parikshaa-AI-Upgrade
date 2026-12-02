import sys

# Mistake: closes a squad only when size * skill > x, so a squad that reaches x exactly
# ("at least x") is not counted in time.
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, x = int(data[pos]), int(data[pos + 1])
    pos += 2
    s = sorted((int(v) for v in data[pos:pos + n]), reverse=True)
    pos += n
    squads = size = 0
    for v in s:
        size += 1
        if size * v > x:
            squads += 1
            size = 0
    out.append(squads)
print("\n".join(map(str, out)))
