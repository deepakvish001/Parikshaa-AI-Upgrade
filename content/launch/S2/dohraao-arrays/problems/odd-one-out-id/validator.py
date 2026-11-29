import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
if not re.fullmatch(r"[1-9][0-9]*", lines[0]):
    fail("line 1: expected n")
n = int(lines[0])
if not 1 <= n <= 99999 or n % 2 == 0:
    fail(f"n = {n} must be odd and in 1..99999")
parts = lines[1].split(" ")
if len(parts) != n or not all(re.fullmatch(r"[1-9][0-9]*", p) for p in parts):
    fail(f"line 2: expected {n} positive integers with single spaces")
cnt = {}
for p in parts:
    v = int(p)
    if not 1 <= v <= 10**6:
        fail(f"badge {v} is outside 1..10^6")
    cnt[v] = cnt.get(v, 0) + 1
ones = [v for v, c in cnt.items() if c == 1]
if len(ones) != 1 or any(c not in (1, 2) for c in cnt.values()):
    fail("every badge must appear exactly twice except exactly one badge, which appears once")
