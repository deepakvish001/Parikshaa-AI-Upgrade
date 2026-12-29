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
seen = set()
for _ in range(q):
    name, *a = line().split(" ")
    need(name in ("put", "both", "get", "has", "names") and a, "a command")
    if name != "both":
        need(a[0] in ("left", "right"), "the box")
        a = a[1:]
    if name == "names":
        need(not a, "names takes a box")
        continue
    need(a, "a name")
    if name in ("get", "has"):
        need(len(a) == 1, "one name")
        used = a
    else:
        need(len(a) >= 2 and a[1].isdigit() and int(a[1]) <= 3 and len(a) == 2 + int(a[1]), "the needs")
        used = [a[0]] + a[2:]
        need(len(set(used)) == len(used) and all(x > a[0] for x in a[2:]), "needs come later in the alphabet")
    need(all(0 < len(x) <= 12 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789_-" for c in x) for x in used), "a name")
    seen |= set(used)
need(len(seen) <= 8, "at most 8 names")

need(AT == len(DATA), "extra lines at the end")
