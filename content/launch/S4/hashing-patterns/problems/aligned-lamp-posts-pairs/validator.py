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
    fail("first line is not a positive integer")
n = int(lines[0])
if not 1 <= n <= 200000:
    fail(f"n = {n} is outside 1..200000")
if len(lines) != n + 1:
    fail(f"expected {n + 1} lines, got {len(lines)}")
num = re.compile(r"-?(0|[1-9][0-9]*)")
for i in range(n):
    parts = lines[1 + i].split(" ")
    if len(parts) != 2:
        fail(f"post {i + 1}: expected 2 integers")
    for t in parts:
        if not num.fullmatch(t) or t == "-0":
            fail(f"post {i + 1}: {t!r} is not an integer")
        if not -10**9 <= int(t) <= 10**9:
            fail(f"post {i + 1}: {t} is outside -10^9..10^9")
