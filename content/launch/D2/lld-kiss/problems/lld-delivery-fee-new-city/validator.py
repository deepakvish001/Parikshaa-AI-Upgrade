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
for _ in range(q):
    p = line().split(" ")
    need(p[0] in ("open", "fee") and len(p) == (7 if p[0] == "open" else 5), "a command and its parts")
    need(p[1] in ("1", "2"), "desk")
    need(p[2] != "" and all(c in "abcdefghijklmnopqrstuvwxyz0123456789_-" for c in p[2]), "city")
    need(all(x.isdigit() for x in p[3:]), "numbers")
    a = [int(x) for x in p[3:]]
    if p[0] == "open":
        need(a[0] <= 100 and a[1] <= 100 and 1 <= a[2] <= 100 and 1 <= a[3] <= 10000, "a city's numbers")
    else:
        need(1 <= a[0] <= 10000 and 1 <= a[1] <= 100, "total or km")

need(AT == len(DATA), "extra lines at the end")
