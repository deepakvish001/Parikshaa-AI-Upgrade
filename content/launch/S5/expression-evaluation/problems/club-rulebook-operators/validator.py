import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
SYMBOLS = set("+-*/^%&|<>~?@#$=:;")
if not lines or not re.fullmatch(r"[1-9][0-9]*", lines[0]):
    fail("first line must be k")
k = int(lines[0])
if not 1 <= k <= 18:
    fail(f"k = {k} is outside 1..18")
prec, direction = {}, {}
level_dir = {}
for i in range(1, k + 1):
    m = re.fullmatch(r"(\S) ([1-9]) ([LR])", lines[i])
    if not m:
        fail(f"line {i + 1}: expected 'symbol level L|R'")
    c, p, a = m.group(1), int(m.group(2)), m.group(3)
    if c not in SYMBOLS:
        fail(f"line {i + 1}: symbol {c} is not allowed")
    if c in prec:
        fail(f"line {i + 1}: symbol {c} given twice")
    if level_dir.get(p, a) != a:
        fail(f"line {i + 1}: two operators of level {p} with different directions")
    level_dir[p] = a
    prec[c] = p
if not re.fullmatch(r"[1-9][0-9]*", lines[k + 1]):
    fail("line after the table must be t")
t = int(lines[k + 1])
if not 1 <= t <= 10**4:
    fail(f"t = {t} is outside 1..10^4")
if len(lines) != k + 2 + t:
    fail(f"expected {k + 2 + t} lines, got {len(lines)}")
total = 0
for q in range(t):
    s = lines[k + 2 + q]
    total += len(s)
    expect = True
    depth = 0
    for c in s:
        if "a" <= c <= "z":
            if not expect:
                fail(f"expression {q + 1}: two operands in a row")
            expect = False
        elif c == "(":
            if not expect:
                fail(f"expression {q + 1}: '(' after an operand")
            depth += 1
        elif c == ")":
            if expect or depth == 0:
                fail(f"expression {q + 1}: bad ')'")
            depth -= 1
        elif c in prec:
            if expect:
                fail(f"expression {q + 1}: operator where an operand should be")
            expect = True
        else:
            fail(f"expression {q + 1}: character {c!r} is not in the table")
    if expect or depth != 0:
        fail(f"expression {q + 1}: not complete")
if total > 2 * 10**5:
    fail("more than 2 * 10^5 characters in all")
