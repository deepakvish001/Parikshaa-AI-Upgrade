import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines or not re.fullmatch(r"[1-9][0-9]*", lines[0]):
    fail("first line must be t")
t = int(lines[0])
if not 1 <= t <= 10**4:
    fail(f"t = {t} is outside 1..10^4")
if len(lines) != t + 1:
    fail(f"expected {t + 1} lines, got {len(lines)}")
total = 0
for q in range(1, t + 1):
    s = lines[q]
    if not re.fullmatch(r"[a-z+\-*/^]{1,4999}", s):
        fail(f"line {q + 1}: only a-z and + - * / ^, length 1..4999")
    total += len(s)
    depth = 0
    for c in s:
        if c.isalpha():
            depth += 1
        else:
            if depth < 2:
                fail(f"line {q + 1}: an operator has fewer than 2 operands")
            depth -= 1
    if depth != 1:
        fail(f"line {q + 1}: not a valid postfix expression")
if total > 2 * 10**5:
    fail(f"{total} characters in all, more than 2 * 10^5")
