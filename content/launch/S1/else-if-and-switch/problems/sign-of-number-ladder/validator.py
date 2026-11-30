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
if len(p) > 20 or not re.fullmatch(r"0|-?[1-9][0-9]*", p):
    fail(f"{p!r} is not a whole number without leading zeros (and -0 is not allowed)")
n = int(p)
if not -10 ** 18 <= n <= 10 ** 18:
    fail(f"n = {n} is outside -10^18..10^18")
