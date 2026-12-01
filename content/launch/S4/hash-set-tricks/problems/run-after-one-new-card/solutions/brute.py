import sys

# Plainly correct: try every useful new card (no card, or 1 above or 1 below any number we have),
# and for each choice measure the longest chain by walking up from every number.
data = sys.stdin.read().split()
n = int(data[0])
have = set(int(v) for v in data[1:1 + n])


def longest(s):
    best = 0
    for x in s:
        y = x
        while y + 1 in s:
            y += 1
        best = max(best, y - x + 1)
    return best


choices = [None] + [x + 1 for x in have] + [x - 1 for x in have if x - 1 >= 1]
ans = 0
for c in choices:
    s = set(have)
    if c is not None:
        s.add(c)
    ans = max(ans, longest(s))
print(ans)
