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
head = lines[0].split(" ") if lines else []
if len(head) != 2 or not POS.fullmatch(head[0]) or not POS.fullmatch(head[1]):
    fail("line 1 is not 'n C'")
n, cap = int(head[0]), int(head[1])
if not 1 <= n <= 40000:
    fail(f"n = {n} is outside 1..4*10^4")
if not 1 <= cap <= 2 * 10**9:
    fail(f"C = {cap} is outside 1..2*10^9")
if len(lines) != 1 + n:
    fail(f"expected {1 + n} lines for n = {n}, got {len(lines)}")
load = 0
for i in range(n):
    p = lines[1 + i].split(" ")
    if len(p) != 2 or not NAT.fullmatch(p[0]) or not NAT.fullmatch(p[1]):
        fail(f"stop {i + 1}: {lines[1 + i]!r} is not 'd u'")
    d, u = int(p[0]), int(p[1])
    if d > load:
        fail(f"stop {i + 1}: d = {d} people get off, but only {load} are on the bus")
    if u > 2 * 10**9:
        fail(f"stop {i + 1}: u = {u} is above 2*10^9")
    load -= d
    load += min(u, cap - load)
