import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines or not lines[0].isdigit():
    fail("line 1: expected t")
t = int(lines[0])
if not 1 <= t <= 3:
    fail(f"t = {t} is outside 1..3")
if len(lines) != t + 1:
    fail(f"expected {t} puzzle lines, got {len(lines) - 1}")
pattern = re.compile(r"[A-Z]{1,8}(\+[A-Z]{1,8}){1,4}=[A-Z]{1,8}")
for i, line in enumerate(lines[1:], start=2):
    if not pattern.fullmatch(line):
        fail(f"line {i}: {line!r} is not WORD+WORD(+...)=WORD with 2..5 addends of 1..8 capital letters")
    if len(set(line) - set("+=")) > 10:
        fail(f"line {i}: more than 10 different letters")
