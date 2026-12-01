import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 1:
    fail(f"expected exactly 1 line, got {len(lines)}")
if not re.fullmatch(r"[1-9]\d*", lines[0]):
    fail(f"{lines[0]!r} is not 1 positive integer n")
n = int(lines[0])
if not 1 <= n <= 200:
    fail(f"n = {n} is outside 1..200")
