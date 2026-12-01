import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


NAME = re.compile(r"[a-z]{1,10}")
RESERVED = {"new", "null", "print", "same"}
INT = re.compile(r"-?(0|[1-9][0-9]*)")


def name_ok(s):
    return NAME.fullmatch(s) is not None and s not in RESERVED


def value_ok(s):
    return INT.fullmatch(s) is not None and s != "-0" and -10**9 <= int(s) <= 10**9


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines or not re.fullmatch(r"[1-9][0-9]*", lines[0]):
    fail("line 1: expected m")
m = int(lines[0])
if not 1 <= m <= 20000:
    fail(f"m = {m} is outside 1..20000")
if len(lines) != m + 1:
    fail(f"expected {m + 1} lines, got {len(lines)}")
box = {}
nbox = 0
shows = 0
for q in range(1, m + 1):
    p = lines[q].split(" ")
    where = f"line {q + 1}"
    if p[0] == "print":
        if len(p) != 2 or not name_ok(p[1]):
            fail(f"{where}: bad print")
        shows += 1
    elif p[0] == "same":
        if len(p) != 3 or not name_ok(p[1]) or not name_ok(p[2]):
            fail(f"{where}: bad same")
        shows += 1
    elif len(p) == 3 and p[1] == "=" and p[0].endswith(".val"):
        x = p[0][:-4]
        if not name_ok(x) or not value_ok(p[2]):
            fail(f"{where}: bad .val line")
        if box.get(x) is None:
            fail(f"{where}: {x} is null, so {x}.val cannot be set")
    elif len(p) == 4 and p[1] == "=" and p[2] == "new":
        if not name_ok(p[0]) or not value_ok(p[3]):
            fail(f"{where}: bad new line")
        box[p[0]] = nbox
        nbox += 1
    elif len(p) == 3 and p[1] == "=":
        if not name_ok(p[0]):
            fail(f"{where}: bad name")
        if p[2] == "null":
            box[p[0]] = None
        elif name_ok(p[2]):
            box[p[0]] = box.get(p[2])
        else:
            fail(f"{where}: bad right side")
    else:
        fail(f"{where}: unknown line")
if shows == 0:
    fail("the script prints nothing")
