import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not 2 <= len(lines) <= 4:
    fail(f"expected 2 to 4 lines (the PIN and 1 to 3 tries), got {len(lines)}")
vals = []
for line in lines:
    if not re.fullmatch(r"[1-9][0-9]{3}", line):
        fail(f"{line!r} is not a 4-digit PIN from 1000 to 9999")
    vals.append(int(line))
p, tries = vals[0], vals[1:]
for i, a in enumerate(tries[:-1]):
    if a == p:
        fail(f"try {i + 1} is right, so the input must stop there")
if len(tries) < 3 and tries[-1] != p:
    fail(f"only {len(tries)} tries and the last one is wrong: the input must have 3 tries")
