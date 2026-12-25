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


q = ints(1, 1, 2000)[0]
types, kites, printed = {"Kite"}, set(), 0
def word(s):
    return 1 <= len(s) <= 5 and s.isalpha() and s.islower()
def num(s, lo):
    need(s.isdigit() and lo <= int(s) <= 1000, "number")
for i in range(q):
    w = line().split()
    c = w[0]
    if c == "type":
        need(len(w) == 5 and w[1] not in types and w[2] in types and w[3] in ("add", "mul", "pre", "set", "none"), "type")
        num(w[4], 0)
        types.add(w[1])
    elif c in ("rule", "sign", "drop"):
        need(w[1] in types and w[1] != "Kite", "which type")
        if c == "rule":
            need(len(w) == 4 and w[2] in ("add", "mul", "pre", "set"), "rule")
            num(w[3], 0)
        elif c == "sign":
            need(len(w) == 3 and word(w[2]), "sign")
        else:
            need(len(w) == 3 and w[2] in ("fly", "title"), "drop")
    elif c == "make":
        need(len(w) == 5 and w[1] not in kites and w[2] in types and word(w[4]), "make")
        num(w[3], 1)
        kites.add(w[1])
    else:
        need(c in ("grow", "fly", "title") and w[1] in kites and len(w) == (2 if c == "title" else 3), "command")
        if c != "title":
            num(w[2], 0)
        if c != "grow":
            printed += 1
need(len(types) <= 51 and printed > 0, "limits")

need(AT == len(DATA), "extra lines at the end")
