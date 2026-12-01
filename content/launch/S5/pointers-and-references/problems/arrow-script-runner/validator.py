import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


NAME = re.compile(r"[a-z]{1,6}")
RESERVED = ("new", "null", "print")


def is_name(w):
    return NAME.fullmatch(w) is not None and w not in RESERVED


def number(w, where):
    if not re.fullmatch(r"-?\d+", w):
        fail(f"{where}: {w!r} is not an integer")
    v = int(w)
    if not -1000 <= v <= 1000:
        fail(f"{where}: value {v} is outside -1000..1000")
    return v


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
m = int(lines[0])
if not 1 <= m <= 30000:
    fail(f"m = {m} is outside 1..30000")
if len(lines) != m + 1:
    fail(f"expected {m + 1} lines, got {len(lines)}")
val, nxt, var = [0], [0], {}
printed = 0


def read(w, where):
    if w == "null":
        return 0
    if not is_name(w):
        fail(f"{where}: bad name {w!r}")
    if w not in var:
        fail(f"{where}: {w} is read before it is assigned")
    return var[w]


def deref(w, where):
    b = read(w, where)
    if b == 0:
        fail(f"{where}: {w} is null but its box is used")
    return b


for i in range(1, m + 1):
    where = f"line {i + 1}"
    p = lines[i].split(" ")
    if p[0] == "print":
        if len(p) != 2:
            fail(f"{where}: print takes one name")
        b = read(p[1], where)
        steps = 0
        while b:
            steps += 1
            if steps > len(val):
                fail(f"{where}: the chain has a cycle")
            b = nxt[b]
        printed += max(steps, 1)
        continue
    if len(p) not in (3, 4) or p[1] != "=":
        fail(f"{where}: bad command {lines[i]!r}")
    lhs, rhs = p[0], p[2]
    if lhs.endswith(".next") or lhs.endswith(".val"):
        if len(p) != 3:
            fail(f"{where}: bad command")
        if lhs.endswith(".next"):
            bx = deref(lhs[:-5], where)
            nxt[bx] = read(rhs, where)
        else:
            bx = deref(lhs[:-4], where)
            val[bx] = number(rhs, where)
        continue
    if not is_name(lhs):
        fail(f"{where}: bad name {lhs!r}")
    if rhs == "new":
        if len(p) != 4:
            fail(f"{where}: new needs a value")
        val.append(number(p[3], where))
        nxt.append(0)
        var[lhs] = len(val) - 1
    elif len(p) != 3:
        fail(f"{where}: bad command")
    elif rhs.endswith(".next"):
        var[lhs] = nxt[deref(rhs[:-5], where)]
    else:
        var[lhs] = read(rhs, where)
if printed > 100000:
    fail(f"the prints show {printed} values in total, more than 10^5")
