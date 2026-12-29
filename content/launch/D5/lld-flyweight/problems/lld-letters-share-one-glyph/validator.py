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
size = 0
asked = 0
for _ in range(q):
    name, *a = line().split(" ")
    if name == "type":
        need(len(a) == 2 and len(a[0]) == 1 and 1 <= len(a[1]) <= 10, "a letter and a font")
        need(all("a" <= c <= "z" for c in a[0] + a[1]), "a-z only")
        size += 1
    elif name == "same":
        need(len(a) == 2 and all(x.isdigit() and 1 <= int(x) <= size for x in a), "places on the page")
    else:
        need(name in ("page", "shelf", "draw", "cast") and not a, "a command")
        if name in ("page", "shelf"):
            size = 0
    asked += name in ("same", "draw", "cast")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
