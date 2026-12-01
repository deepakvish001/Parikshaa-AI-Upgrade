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
if sum(len(l) for l in lines[1:]) > 2 * 10**5:
    fail("more than 2 * 10^5 characters in all")
for q in range(1, t + 1):
    s = lines[q]
    if not re.fullmatch(r"[TF!&^|>()]+", s):
        fail(f"line {q + 1}: only T F ! & ^ | > ( )")
    expect = True  # an operand (or '!' or '(') must come next
    depth = 0
    for c in s:
        if c in "TF":
            if not expect:
                fail(f"line {q + 1}: two operands in a row")
            expect = False
        elif c == "!" or c == "(":
            if not expect:
                fail(f"line {q + 1}: '{c}' after an operand")
            if c == "(":
                depth += 1
                if depth > 5 * 10**4:
                    fail(f"line {q + 1}: brackets nested more than 5 * 10^4 deep")
        elif c == ")":
            if expect:
                fail(f"line {q + 1}: ')' where an operand should be")
            depth -= 1
            if depth < 0:
                fail(f"line {q + 1}: unmatched ')'")
        else:
            if expect:
                fail(f"line {q + 1}: operator where an operand should be")
            expect = True
    if expect or depth != 0:
        fail(f"line {q + 1}: the expression is not complete")
