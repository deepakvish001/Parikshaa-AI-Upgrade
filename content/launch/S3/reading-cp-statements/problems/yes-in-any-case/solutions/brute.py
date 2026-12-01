import sys

# Plainly correct: try deleting every letter, and check whether what is left is a
# non-empty word written twice. O(n^2) per recording, only for small tests.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
lines = []
for _ in range(t):
    n = int(data[pos])
    s = data[pos + 1]
    pos += 2
    ok = False
    for p in range(n):
        rest = s[:p] + s[p + 1:]
        half = len(rest) // 2
        if len(rest) > 0 and len(rest) % 2 == 0 and rest[:half] == rest[half:]:
            ok = True
    lines.append("YES" if ok else "NO")
print("\n".join(lines))
