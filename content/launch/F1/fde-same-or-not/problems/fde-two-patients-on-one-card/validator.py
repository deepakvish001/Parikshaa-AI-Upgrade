import sys

DATA = sys.stdin.read().split("\n")
if DATA and DATA[-1] == "":
    DATA.pop()
AT = 0


def need(ok, message):
    if not ok:
        print(f"line {AT}: {message}", file=sys.stderr)
        sys.exit(1)


def line():
    global AT
    need(AT < len(DATA), "a line is missing")
    AT += 1
    text = DATA[AT - 1]
    need(text == text.strip() and "  " not in text, "spaces at an end, or two together")
    return text


def ints(count=None, lo=None, hi=None):
    out = []
    for x in line().split(" "):
        need(x.lstrip("-").isdigit() and str(int(x)) == x, f"{x!r} is not a plain integer")
        out.append(int(x))
    need(count is None or len(out) == count, f"expected {count} numbers, found {len(out)}")
    need(lo is None or min(out) >= lo, f"a number is below {lo}")
    need(hi is None or max(out) <= hi, f"a number is above {hi}")
    return out


import json
t = ints(1, 1, 200)[0]
FIELDS = {"name", "phone", "power"}
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"ops"} and 1 <= len(c["ops"]) <= 300, "1 to 300 calls")
    known = set()
    for op, *a in c["ops"]:
        if op == "add":
            need(type(a[0]) is int and 1 <= a[0] <= 9999 and a[0] not in known, "a new number")
            need(set(a[1]) == FIELDS and all(v is None or isinstance(v, str) for v in a[1].values()), "the three fields")
            known.add(a[0])
        elif op == "undo":
            need(len(a) == 1 and type(a[0]) is int and 0 <= a[0] <= 1000, "a merge number")
        elif op == "merge":
            need(len(a) == 2 and set(a) <= known, "two known numbers")
        elif op == "show":
            need(len(a) == 1 and a[0] in known, "a known number")
        elif op == "visit":
            need(len(a) == 2 and a[0] in known and isinstance(a[1], str), "a known number and a note")
        else:
            need(op == "set" and len(a) == 3 and a[0] in known and a[1] in FIELDS and isinstance(a[2], str), "a known number, a field and a text")

need(AT == len(DATA), "extra lines at the end")
