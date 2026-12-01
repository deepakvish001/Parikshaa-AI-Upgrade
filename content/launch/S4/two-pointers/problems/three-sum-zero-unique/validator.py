import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"-?(0|[1-9][0-9]*)$")
data = sys.stdin.read().split()
if not data:
    fail("missing n")
for tok in data:
    if not INT.match(tok):
        fail(f"token {tok!r} is not an integer")
n = int(data[0])
if not 1 <= n <= 4000:
    fail(f"n = {n} is outside 1..4000")
if len(data) != 1 + n:
    fail(f"expected {1 + n} tokens, got {len(data)}")
d = [int(v) for v in data[1:]]
for i, v in enumerate(d):
    if not -100000 <= v <= 100000:
        fail(f"d[{i + 1}] = {v} is outside -10^5..10^5")
# the promise: at most 3 * 10^4 different triplets
s = sorted(d)
m = 0
for i in range(n - 2):
    if i > 0 and s[i] == s[i - 1]:
        continue
    l, r = i + 1, n - 1
    while l < r:
        t = s[i] + s[l] + s[r]
        if t < 0:
            l += 1
        elif t > 0:
            r -= 1
        else:
            m += 1
            l += 1
            r -= 1
            while l < r and s[l] == s[l - 1]:
                l += 1
            while l < r and s[r] == s[r + 1]:
                r -= 1
if m > 30000:
    fail(f"{m} different triplets, more than 30000")
