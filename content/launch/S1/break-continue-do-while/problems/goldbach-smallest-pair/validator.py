import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 1:
    fail(f"expected exactly 1 line, got {len(lines)}")
p = lines[0]
if not re.fullmatch(r"[1-9][0-9]*", p):
    fail(f"{p!r} is not a positive whole number without leading zeros")
n = int(p)
if not 4 <= n <= 10 ** 6:
    fail(f"n = {n} is outside 4..10^6")
if n % 2 != 0:
    fail(f"n = {n} is not even")
