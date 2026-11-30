import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if len(data) < 2:
    fail("missing r or c")
r, c = int(data[0]), int(data[1])
if r < 1 or c < 1 or r * c > 8 * 10**4:
    fail(f"r = {r}, c = {c}: need r, c >= 1 and r * c <= 8*10^4")
if len(data) != 2 + r * c:
    fail(f"expected {2 + r * c} tokens, got {len(data)}")
for k in range(r * c):
    t = data[2 + k]
    if not re.fullmatch(r"-?(0|[1-9]\d*)", t) or t == "-0" or not -10**9 <= int(t) <= 10**9:
        fail(f"cell {k // c + 1},{k % c + 1}: {t!r} is outside -10^9..10^9")
