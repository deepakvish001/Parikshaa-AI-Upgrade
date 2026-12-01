import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


POS = re.compile(r"[1-9]\d*")
lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
if not POS.fullmatch(lines[0]):
    fail("line 1 is not 'n'")
n = int(lines[0])
if not 1 <= n <= 50000:
    fail(f"n = {n} is outside 1..5*10^4")
parts = lines[1].split(" ")
if len(parts) != n:
    fail(f"line 2 has {len(parts)} numbers, expected n = {n}")
for i, p in enumerate(parts):
    if not POS.fullmatch(p) or int(p) > 10**18:
        fail(f"a_{i + 1} = {p!r} is not an integer in 1..10^18")
