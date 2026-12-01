import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
if not text.endswith("\n"):
    fail("input must end with a new line")
lines = text[:-1].split("\n")
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
if not lines[0].isdigit():
    fail("line 1 must be one integer n")
n = int(lines[0])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
parts = lines[1].split(" ")
if len(parts) != n:
    fail(f"line 2: expected {n} numbers separated by single spaces, got {len(parts)} parts")
for p in parts:
    body = p[1:] if p.startswith("-") else p
    if not body.isdigit() or (len(body) > 1 and body[0] == "0") or p == "-0":
        fail(f"line 2: {p!r} is not a plain integer")
    v = int(p)
    if not -100000 <= v <= 100000:
        fail(f"line 2: {v} is outside -10^5..10^5")
