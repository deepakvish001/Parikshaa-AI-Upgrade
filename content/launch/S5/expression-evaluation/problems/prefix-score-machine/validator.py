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
LIM = 10**18
total = 0
NUM = re.compile(r"0|[1-9][0-9]{0,6}")
for q in range(1, t + 1):
    line = lines[q]
    if line == "" or line != line.strip() or "  " in line:
        fail(f"line {q + 1}: tokens must be separated by single spaces")
    tokens = line.split(" ")
    total += len(tokens)
    stack = []
    for tok in reversed(tokens):
        if tok in ("+", "-", "*"):
            if len(stack) < 2:
                fail(f"line {q + 1}: an operator has fewer than 2 operands")
            a, b = stack.pop(), stack.pop()
            v = a + b if tok == "+" else a - b if tok == "-" else a * b
            if abs(v) > LIM:
                fail(f"line {q + 1}: a value passes 10^18")
            stack.append(v)
        else:
            if not NUM.fullmatch(tok) or int(tok) > 10**6:
                fail(f"line {q + 1}: bad number {tok[:20]}")
            stack.append(int(tok))
    if len(stack) != 1:
        fail(f"line {q + 1}: not a valid prefix expression")
if total > 10**5:
    fail(f"{total} tokens in all, more than 10^5")
