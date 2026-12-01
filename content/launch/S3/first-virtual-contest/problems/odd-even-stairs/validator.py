import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


POS = re.compile(r"[1-9]\d*")
lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines or not POS.fullmatch(lines[0]):
    fail("line 1 is not 't'")
t = int(lines[0])
if not 1 <= t <= 10**4:
    fail(f"t = {t} is outside 1..10^4")
if len(lines) != 1 + t:
    fail(f"expected {1 + t} lines for t = {t}, got {len(lines)}")
for c in range(t):
    p = lines[1 + c].split(" ")
    if len(p) != 2 or not all(POS.fullmatch(x) for x in p):
        fail(f"test {c + 1}: {lines[1 + c]!r} is not 'n k'")
    n, k = int(p[0]), int(p[1])
    if not 1 <= n <= 10**9 or not 1 <= k <= 10**9:
        fail(f"test {c + 1}: n = {n}, k = {k} must both be in 1..10^9")
