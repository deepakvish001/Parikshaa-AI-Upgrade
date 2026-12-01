import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read()
lines = data.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 1:
    fail(f"expected 1 line, got {len(lines)}")
s = lines[0]
if not 1 <= len(s) <= 200000:
    fail(f"length {len(s)} is outside 1..200000")
depth = 0
expect_term = True  # True: a number or '(' must come next; False: an operator or ')'
i = 0
while i < len(s):
    c = s[i]
    if expect_term:
        if c == "(":
            depth += 1
            i += 1
        elif c.isdigit():
            j = i
            while j < len(s) and s[j].isdigit():
                j += 1
            num = s[i:j]
            if len(num) > 1 and num[0] == "0":
                fail(f"number {num} has a leading zero")
            if len(num) > 10 or int(num) > 10 ** 9:
                fail(f"number {num} is above 10^9")
            expect_term = False
            i = j
        else:
            fail(f"position {i}: expected a number or '(', got {c!r}")
    else:
        if c in "+-":
            expect_term = True
        elif c == ")":
            depth -= 1
            if depth < 0:
                fail(f"position {i}: ')' without '('")
        else:
            fail(f"position {i}: expected an operator or ')', got {c!r}")
        i += 1
if expect_term:
    fail("the line ends where a number or '(' is expected")
if depth != 0:
    fail(f"{depth} brackets are not closed")
