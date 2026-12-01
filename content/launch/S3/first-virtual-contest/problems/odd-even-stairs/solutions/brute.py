import sys

# Plainly correct: keep the set of steps that can be reached after 0, 1, 2, ... jumps,
# adding 1 or 3 to every step each time. Small tests only (k up to 30).
data = sys.stdin.read().split()
t = int(data[0])
out = []
for tc in range(t):
    n, k = int(data[1 + 2 * tc]), int(data[2 + 2 * tc])
    steps = {0}
    for _ in range(k):
        steps = {s + d for s in steps for d in (1, 3)}
    out.append("YES" if n in steps else "NO")
print("\n".join(out))
