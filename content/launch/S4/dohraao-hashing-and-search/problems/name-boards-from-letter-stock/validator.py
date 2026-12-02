import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"(0|[1-9][0-9]*)$")
lines = sys.stdin.read().split("\n")
while lines and lines[-1] == "":
    lines.pop()
if len(lines) != 3:
    fail(f"expected 3 lines, got {len(lines)}")
name = lines[0]
if not re.fullmatch(r"[a-z]{1,200000}", name):
    fail("line 1 must be 1 to 200000 lowercase letters")
counts = lines[1].split(" ")
if len(counts) != 26:
    fail(f"line 2 must have 26 counts, got {len(counts)}")
for i, t in enumerate(counts):
    if not INT.match(t) or int(t) > 10**12:
        fail(f"count {i + 1} ({t!r}) is not an integer in 0..10^12")
w = lines[2]
if not INT.match(w) or int(w) > 10**12:
    fail(f"w ({w!r}) is not an integer in 0..10^12")
