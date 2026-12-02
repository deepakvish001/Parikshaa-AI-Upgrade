import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 4:
    fail(f"expected 4 lines, got {len(lines)}")
num = re.compile(r"[1-9][0-9]*")
for at, name in ((0, "n"), (2, "m")):
    if not num.fullmatch(lines[at]):
        fail(f"line {at + 1}: {name} = {lines[at]!r} is not a positive integer")
    v = int(lines[at])
    if not 1 <= v <= 100000:
        fail(f"{name} = {v} is outside 1..100000")
    parts = lines[at + 1].split(" ")
    if len(parts) != v:
        fail(f"line {at + 2}: expected {v} roll numbers, got {len(parts)}")
    for i, t in enumerate(parts):
        if not num.fullmatch(t):
            fail(f"line {at + 2}, number {i + 1}: {t!r} is not a positive integer")
        if int(t) > 10**9:
            fail(f"line {at + 2}, number {i + 1}: {t} is above 10^9")
