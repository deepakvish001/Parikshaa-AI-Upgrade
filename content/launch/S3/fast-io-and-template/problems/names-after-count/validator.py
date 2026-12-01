import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


POS = re.compile(r"[1-9]\d*")
NAME = re.compile(r"[A-Z][a-z]{0,11}( [A-Z][a-z]{0,11}){0,3}")
text = sys.stdin.read()
if not text.endswith("\n"):
    fail("the input must end with a line break")
lines = text[:-1].split("\n")
if not POS.fullmatch(lines[0]) or int(lines[0]) > 20000:
    fail(f"n: {lines[0]!r} is outside 1..20000")
n = int(lines[0])
if len(lines) != n + 1:
    fail(f"expected {n} name lines, got {len(lines) - 1}")
for i in range(1, n + 1):
    name = lines[i]
    if len(name) > 40:
        fail(f"name {i}: {len(name)} characters, more than 40")
    if not NAME.fullmatch(name):
        fail(f"name {i}: {name!r} is not 1 to 4 words of a capital and 0 to 11 small letters, 1 space apart")
