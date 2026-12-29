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
shown = 0
for i in range(q):
    name, *a = line().split(" ")
    need((name == "bank") or i > 0, "the first command is bank")
    if name == "rule":
        need(a in (["nearest"], ["busy"], ["turns"], ["last"]) or (len(a) == 2 and a[0] == "fixed" and a[1].isdigit() and int(a[1]) <= 20), "a rule")
        continue
    size = {"bank": 2, "call": 1, "tick": 1, "out": 1, "back": 1, "show": 0}
    need(name in size and len(a) == size[name] and all(x.isdigit() for x in a), "a command and its numbers")
    a = [int(x) for x in a]
    if name == "bank":
        need(1 <= a[0] <= 8 and 1 <= a[1] <= 60, "count and top")
    elif name == "call":
        need(a[0] <= 99, "floor")
    elif name == "tick":
        need(1 <= a[0] <= 60, "k")
    elif name in ("out", "back"):
        need(a[0] <= 20, "id")
    shown += name != "bank"
need(shown > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
