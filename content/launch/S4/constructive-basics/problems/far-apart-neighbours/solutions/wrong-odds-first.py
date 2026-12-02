import sys

# Mistake: puts the odd roll numbers first, then the even ones. Where the halves meet, the
# largest odd stands next to 2, and for n = 4 that is 3 next to 2: 1 3 2 4.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for c in range(1, t + 1):
    n = int(data[c])
    if n in (2, 3):
        out.append("-1")
    else:
        out.append(" ".join(map(str, list(range(1, n + 1, 2)) + list(range(2, n + 1, 2)))))
print("\n".join(out))
