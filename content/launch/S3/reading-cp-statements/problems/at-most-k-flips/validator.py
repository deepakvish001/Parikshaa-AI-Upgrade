import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


POS = re.compile(r"[1-9]\d*")
NAT = re.compile(r"0|[1-9]\d*")
lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines or not POS.fullmatch(lines[0]):
    fail("line 1 is not 't'")
t = int(lines[0])
if not 1 <= t <= 10**4:
    fail(f"t = {t} is outside 1..10^4")
if len(lines) != 1 + 2 * t:
    fail(f"expected {1 + 2 * t} lines for t = {t}, got {len(lines)}")
total = 0
for c in range(t):
    head = lines[1 + 2 * c].split(" ")
    if len(head) != 2 or not POS.fullmatch(head[0]) or not NAT.fullmatch(head[1]):
        fail(f"test {c + 1}: {lines[1 + 2 * c]!r} is not 'n k'")
    n, k = int(head[0]), int(head[1])
    if not 1 <= n <= 200000:
        fail(f"test {c + 1}: n = {n} is outside 1..2*10^5")
    if not 0 <= k <= n:
        fail(f"test {c + 1}: k = {k} is outside 0..n")
    total += n
    if total > 200000:
        fail(f"the sum of n passes 2*10^5 at test {c + 1}")
    s = lines[2 + 2 * c]
    if len(s) != n or not re.fullmatch(r"[01]+", s):
        fail(f"test {c + 1}: the string is not {n} characters of 0 and 1")
