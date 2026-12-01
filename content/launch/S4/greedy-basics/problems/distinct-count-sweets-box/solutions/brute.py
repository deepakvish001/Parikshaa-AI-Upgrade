import sys

# Plainly correct and slow: take the kinds from the biggest count down, and take pieces out of a kind
# 1 at a time until its count is not used by a kind already in the box (or it reaches 0).
# The work is as big as the answer, so it only suits small tests.
data = sys.stdin.read().split()
n = int(data[0])
c = sorted((int(x) for x in data[1:1 + n]), reverse=True)
used = set()
removed = 0
for x in c:
    while x > 0 and x in used:
        x -= 1
        removed += 1
    if x > 0:
        used.add(x)
print(removed)
