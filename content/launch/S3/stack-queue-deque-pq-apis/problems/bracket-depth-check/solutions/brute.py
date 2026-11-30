import re
import sys

# Plainly correct, no stack: a pair like "()" with nothing inside can always be removed.
# Remove all such pairs at once, again and again. The string is balanced exactly when it
# becomes empty, and the number of rounds is the nesting depth. O(n * depth), small tests only.
PAIRS = re.compile(r"\(\)|\[\]|\{\}")
data = sys.stdin.read().split()
t = int(data[0])
lines = []
for k in range(1, t + 1):
    s = data[k]
    rounds = 0
    while True:
        r = PAIRS.sub("", s)
        if r == s:
            break
        s = r
        rounds += 1
    lines.append("YES " + str(rounds) if s == "" else "NO")
print("\n".join(lines))
