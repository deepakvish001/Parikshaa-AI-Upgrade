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
if not re.fullmatch(r"[1-9]\d*", lines[0]):
    fail(f"line 1: {lines[0]!r} is not k")
k = int(lines[0])
if not 1 <= k <= 500000:
    fail(f"k = {k} is outside 1..500000")
if len(lines[1]) != k:
    fail(f"expected {k} keys, got {len(lines[1])}")
if not re.fullmatch(r"[a-zLRBDHE]+", lines[1]):
    fail("keys must be lowercase letters or L, R, B, D, H, E")
