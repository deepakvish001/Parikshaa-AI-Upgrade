import sys

# Mistake: counts the other students the comic visits before it comes home, not the evenings.
# The last hand-off (back to the owner) is not counted, so every answer is 1 too small, and a
# student who keeps his own comic gets 0 instead of 1.
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos]); pos += 1
    p = [0] + [int(x) for x in data[pos:pos + n]]; pos += n
    ans = [0] * (n + 1)
    seen = [False] * (n + 1)
    for i in range(1, n + 1):
        if not seen[i]:
            others = 0
            j = p[i]
            while j != i:
                others += 1
                j = p[j]
            j = i
            while not seen[j]:
                seen[j] = True
                ans[j] = others
                j = p[j]
    out.append(" ".join(map(str, ans[1:])))
print("\n".join(out))
