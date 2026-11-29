import sys

# Brute force: build the reversed copy of the word and compare the two strings.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for w in data[1:1 + t]:
    out.append("YES" if w == w[::-1] else "NO")
print("\n".join(out))
