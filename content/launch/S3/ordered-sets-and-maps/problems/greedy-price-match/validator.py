import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


POS = re.compile(r"[1-9]\d*")
data = sys.stdin.read().split()
if len(data) < 2:
    fail("missing n or m")
for name, tok in (("n", data[0]), ("m", data[1])):
    if not POS.fullmatch(tok) or int(tok) > 60000:
        fail(f"{name}: {tok!r} is outside 1..60000")
n, m = int(data[0]), int(data[1])
if len(data) != 2 + n + m:
    fail(f"expected {2 + n + m} tokens, got {len(data)}")
for i in range(n):
    v = data[2 + i]
    if not POS.fullmatch(v) or int(v) > 10**6:
        fail(f"card {i + 1}: {v!r} is outside 1..10^6")
for j in range(m):
    b = data[2 + n + j]
    if not POS.fullmatch(b) or int(b) > 10**6:
        fail(f"customer {j + 1}: budget {b!r} is outside 1..10^6")
