import sys
from collections import Counter

# Wrong: decides with a counting rule instead of checking the line. It says "a wave exists
# when no weight appears more than ceil(n / 2) times". That is only the rule for "no two equal
# weights side by side". With n = 5 and weights 2 2 2 1 3, the three 2s must take places 0, 2, 4,
# and the 1 next to a 2 breaks the wave, but this code prints the broken line 2 3 2 2 1.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    a = [int(x) for x in data[pos + 1:pos + 1 + n]]
    pos += 1 + n
    most = max(Counter(a).values())
    if most > (n + 1) // 2:
        out.append("-1")
        continue
    s = sorted(a)
    m = (n + 1) // 2
    b = [s[m - 1 - i // 2] if i % 2 == 0 else s[n - 1 - i // 2] for i in range(n)]
    out.append(" ".join(map(str, b)))
print("\n".join(out))
