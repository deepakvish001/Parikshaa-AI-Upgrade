import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
if not re.fullmatch(r"[1-9][0-9]*", lines[0]):
    fail(f"first line {lines[0]!r} is not a positive integer")
n = int(lines[0])
if not 1 <= n <= 800000:
    fail(f"n = {n} is outside 1..800000")
if len(lines[1]) != n:
    fail(f"register has length {len(lines[1])}, expected {n}")
if not re.fullmatch(r"[PAL]+", lines[1]):
    fail("register has a letter other than P, A, L")
