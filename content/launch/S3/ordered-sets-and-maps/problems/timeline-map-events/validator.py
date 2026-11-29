import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


POS = re.compile(r"[1-9]\d*")
SIGNED = re.compile(r"-?[1-9]\d*")
data = sys.stdin.read().split()
if len(data) < 2:
    fail("missing n or q")
for name, tok in (("n", data[0]), ("q", data[1])):
    if not POS.fullmatch(tok) or int(tok) > 40000:
        fail(f"{name}: {tok!r} is outside 1..40000")
n, q = int(data[0]), int(data[1])
if len(data) != 2 + 2 * n + q:
    fail(f"expected {2 + 2 * n + q} tokens, got {len(data)}")
change = {}
for i in range(n):
    t, d = data[2 + 2 * i], data[3 + 2 * i]
    if not POS.fullmatch(t) or int(t) > 10**6:
        fail(f"log line {i + 1}: t = {t!r} is outside 1..10^6")
    if not SIGNED.fullmatch(d) or abs(int(d)) > 10**6:
        fail(f"log line {i + 1}: d = {d!r} is not a nonzero integer in -10^6..10^6")
    change[int(t)] = change.get(int(t), 0) + int(d)
level = 0
for t in sorted(change):
    level += change[t]
    if level < 0:
        fail(f"the level drops below 0 just after minute {t}")
for j in range(q):
    x = data[2 + 2 * n + j]
    if not POS.fullmatch(x) or int(x) > 10**6:
        fail(f"question {j + 1}: x = {x!r} is outside 1..10^6")
