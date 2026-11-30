import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


POS = re.compile(r"[1-9]\d*")
data = sys.stdin.read().split()
if len(data) < 2:
    fail("missing n or q")
for name, tok in (("n", data[0]), ("q", data[1])):
    if not POS.fullmatch(tok) or int(tok) > 100000:
        fail(f"{name}: {tok!r} is outside 1..100000")
n, q = int(data[0]), int(data[1])
if len(data) != 2 + n + q:
    fail(f"expected {2 + n + q} tokens, got {len(data)}")
for i in range(n):
    t = data[2 + i]
    if not POS.fullmatch(t) or int(t) > 10**6:
        fail(f"token {i + 1}: {t!r} is outside 1..10^6")
for j in range(q):
    x = data[2 + n + j]
    if not POS.fullmatch(x) or int(x) > 10**6:
        fail(f"query {j + 1}: x = {x!r} is outside 1..10^6")
