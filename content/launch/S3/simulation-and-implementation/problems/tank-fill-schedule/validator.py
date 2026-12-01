import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


NAT = re.compile(r"0|[1-9]\d*")
lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
head = lines[0].split(" ")
if len(head) != 3 or not all(NAT.fullmatch(x) for x in head):
    fail(f"line 1: {lines[0]!r} is not 'n C L0'")
n, cap, level = map(int, head)
if not 1 <= n <= 30000:
    fail(f"n = {n} is outside 1..30000")
if not 1 <= cap <= 2 * 10**9:
    fail(f"C = {cap} is outside 1..2*10^9")
if not 0 <= level <= cap:
    fail(f"L0 = {level} is outside 0..C")
if len(lines) != n + 1:
    fail(f"expected {n + 1} lines, got {len(lines)}")
for j in range(1, n + 1):
    p = lines[j].split(" ")
    if len(p) != 3:
        fail(f"line {j + 1}: expected 3 tokens, got {len(p)}")
    if not NAT.fullmatch(p[0]) or not 0 <= int(p[0]) <= 10**9:
        fail(f"line {j + 1}: time {p[0]!r} is not in 0..10^9")
    if p[1] not in ("IN", "OUT"):
        fail(f"line {j + 1}: kind {p[1]!r} is not IN or OUT")
    if not NAT.fullmatch(p[2]) or not 1 <= int(p[2]) <= 2 * 10**9:
        fail(f"line {j + 1}: amount {p[2]!r} is not in 1..2*10^9")
