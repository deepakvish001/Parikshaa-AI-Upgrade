import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


VERSION = re.compile(r"[0-9]+(\.[0-9]+)*$")
raw = sys.stdin.buffer.read()
if len(raw) > 800000:
    fail(f"input has {len(raw)} characters, more than 800000")
text = raw.decode("ascii", errors="replace")
if not text.endswith("\n"):
    fail("input must end with a newline")
lines = text[:-1].split("\n")
if not lines[0].isdigit() or lines[0] != str(int(lines[0])):
    fail("first line must be q")
q = int(lines[0])
if not 1 <= q <= 100000:
    fail(f"q = {q} is outside 1..100000")
if len(lines) != q + 1:
    fail(f"expected {q} pair lines, got {len(lines) - 1}")
for k, line in enumerate(lines[1:], 1):
    parts = line.split(" ")
    if len(parts) != 2:
        fail(f"line {k} must be 2 versions separated by 1 space")
    for v in parts:
        if not VERSION.match(v):
            fail(f"line {k}: {v[:40]!r} is not a version")
        for p in v.split("."):
            if len(p.lstrip("0")) > 30:
                fail(f"line {k}: a part has more than 30 digits after its leading zeros")
