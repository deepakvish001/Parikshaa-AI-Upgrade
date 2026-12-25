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


q = ints(1, 1, 10**5)[0]
takes = 0
for _ in range(q):
    parts = line().split()
    need(len(parts) in (1, 2, 3) and all(p.isdigit() for p in parts), "bad action")
    v = [int(p) for p in parts]
    if v[0] == 1:
        need(len(v) == 2 and 1 <= v[1] <= 10**6, "bad put")
    elif v[0] == 2:
        need(len(v) == 1, "bad take")
        takes += 1
    else:
        need(v[0] == 3 and len(v) == 3 and 1 <= v[1] <= 10**5 and 1 <= v[2] <= 1000, "bad top-up")
need(takes >= 1, "at least one take")

need(AT == len(DATA), "extra lines at the end")
