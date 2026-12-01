import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines or not re.fullmatch(r"[1-9][0-9]*", lines[0]):
    fail("first line is not a positive integer q")
q = int(lines[0])
if not 1 <= q <= 40000:
    fail(f"q = {q} is outside 1..40000")
if len(lines) != q + 1:
    fail(f"expected {q + 1} lines, got {len(lines)}")
for i in range(1, q + 1):
    t = lines[i]
    if not re.fullmatch(r"-?(0|[1-9][0-9]*)", t) or t == "-0":
        fail(f"line {i + 1}: {t!r} is not an integer")
    if abs(int(t)) > 10**18:
        fail(f"line {i + 1}: {t} is more than 10^18 in size")
