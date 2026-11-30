import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


POS = re.compile(r"[1-9]\d*")
INT = re.compile(r"-?(0|[1-9]\d*)")
data = sys.stdin.read().split()
if len(data) < 2:
    fail("missing n or q")
for name, tok in (("n", data[0]), ("q", data[1])):
    if not POS.fullmatch(tok) or int(tok) > 2000:
        fail(f"{name}: {tok!r} is outside 1..2000")
n, q = int(data[0]), int(data[1])
if len(data) != 2 + n + 2 * q:
    fail(f"expected {2 + n + 2 * q} tokens, got {len(data)}")
for i in range(n):
    v = data[2 + i]
    if not INT.fullmatch(v) or v == "-0" or not -10**9 <= int(v) <= 10**9:
        fail(f"profit {i + 1}: {v!r} is outside -10^9..10^9")
for j in range(q):
    l, r = data[2 + n + 2 * j], data[3 + n + 2 * j]
    if not POS.fullmatch(l) or not POS.fullmatch(r):
        fail(f"question {j + 1}: {l!r} {r!r} are not positive integers")
    if not 1 <= int(l) <= int(r) <= n:
        fail(f"question {j + 1}: need 1 <= l <= r <= n, got {l} {r}")
