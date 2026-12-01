import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines or not re.fullmatch(r"[1-9][0-9]*", lines[0]):
    fail("first line must be m")
m = int(lines[0])
if not 1 <= m <= 2 * 10**4:
    fail(f"m = {m} is outside 1..2 * 10^4")
if len(lines) != m + 1:
    fail(f"expected {m + 1} lines, got {len(lines)}")
if sum(len(l) for l in lines[1:]) > 2 * 10**5:
    fail("more than 2 * 10^5 characters in all")
LIM = 10**18
PREC = {"+": 1, "-": 1, "*": 2}
TOK = re.compile(r"0|[1-9][0-9]{0,9}|[a-z]+|[-+*()]")
table = {}
max_depth = 0
for q in range(1, m + 1):
    line = lines[q]
    mm = re.fullmatch(r"([a-z]{1,10})=([0-9a-z+\-*()]+)", line)
    if not mm:
        fail(f"line {q + 1}: must be name=expression with no spaces, a name has 1 to 10 letters")
    name, s = mm.group(1), mm.group(2)
    toks = []
    pos = 0
    while pos < len(s):
        t = TOK.match(s, pos)
        if not t:
            fail(f"line {q + 1}: bad token at {pos}")
        tok = t.group(0)
        if tok[0].isdigit():
            if pos + len(tok) < len(s) and s[pos + len(tok)].isdigit():
                fail(f"line {q + 1}: number with a leading zero or more than 10 digits")
            if int(tok) > 10**9:
                fail(f"line {q + 1}: number {tok} is more than 10^9")
        if tok[0].isalpha() and len(tok) > 10:
            fail(f"line {q + 1}: name longer than 10 letters")
        toks.append(tok)
        pos += len(tok)
    # grammar check + evaluation with two stacks
    nums, ops = [], []
    expect = True
    depth = 0

    def red():
        op = ops.pop()
        b, a = nums.pop(), nums.pop()
        v = a + b if op == "+" else a - b if op == "-" else a * b
        if abs(v) > LIM:
            fail(f"line {q + 1}: a value passes 10^18")
        nums.append(v)

    for tok in toks:
        if tok[0].isalnum():
            if not expect:
                fail(f"line {q + 1}: two operands in a row")
            if tok[0].isalpha():
                if tok not in table:
                    fail(f"line {q + 1}: name {tok} used before it has a value")
                nums.append(table[tok])
            else:
                nums.append(int(tok))
            expect = False
        elif tok == "(":
            if not expect:
                fail(f"line {q + 1}: '(' after an operand")
            ops.append(tok)
            depth += 1
            max_depth = max(max_depth, depth)
        elif tok == ")":
            if expect:
                fail(f"line {q + 1}: ')' where an operand should be")
            while ops and ops[-1] != "(":
                red()
            if not ops:
                fail(f"line {q + 1}: unmatched ')'")
            ops.pop()
            depth -= 1
        else:
            if expect:
                fail(f"line {q + 1}: operator where an operand should be (no unary minus)")
            while ops and ops[-1] != "(" and PREC[ops[-1]] >= PREC[tok]:
                red()
            ops.append(tok)
            expect = True
    if expect:
        fail(f"line {q + 1}: the expression ends too early")
    while ops:
        if ops[-1] == "(":
            fail(f"line {q + 1}: unmatched '('")
        red()
    table[name] = nums[-1]
if max_depth > 5 * 10**4:
    fail("brackets nested more than 5 * 10^4 deep")
