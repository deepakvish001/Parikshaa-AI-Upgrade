import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
if not lines[0].isdigit() or lines[0][0] == "0":
    fail(f"first line {lines[0]!r} is not a positive integer")
t = int(lines[0])
if not 1 <= t <= 100000:
    fail(f"t = {t} is outside 1..100000")
if len(lines) != t + 1:
    fail(f"expected {t} tokens on {t} lines, got {len(lines) - 1} lines")
total = 0
for i, tok in enumerate(lines[1:], 1):
    if not 1 <= len(tok) <= 30:
        fail(f"token {i}: length {len(tok)} is outside 1..30")
    for ch in tok:
        if not 33 <= ord(ch) <= 126:
            fail(f"token {i}: character code {ord(ch)} is outside 33..126")
    total += len(tok)
if total > 700000:
    fail(f"total length {total} is over 700000")
