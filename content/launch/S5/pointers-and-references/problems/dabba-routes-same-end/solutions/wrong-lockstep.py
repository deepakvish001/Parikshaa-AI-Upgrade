import sys

# Wrong: walks both routes together, one step each, and stops as soon as either one reaches its
# last station. If the routes have different lengths, it compares a last station with a middle one.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, x, y = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
    pos += 3 + n
    nxt = [0] + [int(v) for v in data[pos:pos + n]]
    pos += n
    while nxt[x] != 0 and nxt[y] != 0:
        x = nxt[x]
        y = nxt[y]
    out.append("YES" if x == y else "NO")
print("\n".join(out))
