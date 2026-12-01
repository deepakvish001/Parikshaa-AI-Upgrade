import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
if not re.fullmatch(r"[1-9][0-9]*", lines[0]):
    fail("line 1: expected q")
q = int(lines[0])
if not 1 <= q <= 50000:
    fail(f"q = {q} is outside 1..50000")
if len(lines) != q + 1:
    fail(f"expected {q + 1} lines, got {len(lines)}")
total = 0
for i in range(1, q + 1):
    parts = lines[i].split(" ")
    if len(parts) != 2:
        fail(f"line {i + 1}: expected a command and one argument")
    cmd, arg = parts
    if cmd == "visit":
        if not re.fullmatch(r"[a-z]{1,8}", arg):
            fail(f"line {i + 1}: page name must be 1..8 lowercase letters")
    elif cmd in ("back", "forward"):
        if not re.fullmatch(r"[1-9][0-9]*", arg):
            fail(f"line {i + 1}: k must be a positive integer")
        k = int(arg)
        if k > 10**6:
            fail(f"line {i + 1}: k = {k} is above 10^6")
        total += k
    else:
        fail(f"line {i + 1}: unknown command {cmd}")
if total > 10**6:
    fail(f"sum of k = {total} is above 10^6")
