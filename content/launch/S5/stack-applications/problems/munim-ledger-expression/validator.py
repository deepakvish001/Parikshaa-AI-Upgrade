import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


raw = sys.stdin.read()
lines = raw.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
t = int(lines[0])
if not 1 <= t <= 10000:
    fail(f"t = {t} is outside 1..10000")
if len(lines) != t + 1:
    fail(f"expected {t + 1} lines, got {len(lines)}")
total = 0
for q in range(1, t + 1):
    s = lines[q]
    if not 1 <= len(s):
        fail(f"line {q + 1}: empty expression")
    total += len(s)
    # A state machine for the grammar: 'operand' = a number, '(' or unary '-' must come next.
    state = "operand"
    depth = 0
    i = 0
    while i < len(s):
        c = s[i]
        if state == "operand":
            if c.isdigit():
                j = i
                while j < len(s) and s[j].isdigit():
                    j += 1
                if j - i > 9:
                    fail(f"line {q + 1}: a number has more than 9 digits")
                if s[i] == "0" and j - i > 1:
                    fail(f"line {q + 1}: a number has a leading zero")
                state = "after"
                i = j
                continue
            elif c == "(":
                depth += 1
            elif c == "-":
                pass
            else:
                fail(f"line {q + 1}: char {i}: {c!r} where a number, '(' or unary '-' must come")
        else:
            if c in "+-*":
                state = "operand"
            elif c == ")":
                if depth == 0:
                    fail(f"line {q + 1}: char {i}: ')' with no '('")
                depth -= 1
            else:
                fail(f"line {q + 1}: char {i}: {c!r} after an operand")
        i += 1
    if state != "after" or depth != 0:
        fail(f"line {q + 1}: the expression ends early or has an open '('")
if total > 200000:
    fail(f"total length {total} > 200000")
