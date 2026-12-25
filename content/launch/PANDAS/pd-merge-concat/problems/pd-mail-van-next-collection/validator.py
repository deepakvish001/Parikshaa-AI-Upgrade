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


t, = ints(1, 1, 100)
sl = sv = 0
def row():
    x = line().split()
    need(len(x) == 3 and x[0].isdigit() and x[2].isdigit(), "row")
    need(1 <= int(x[0]) <= 1000000 and 0 <= int(x[2]) <= 1000000, "range")
    need(x[1].isalpha() and x[1].islower() and len(x[1]) <= 10, "office")
    return x
for _ in range(t):
    a = line().split()
    need(len(a) == 3 and all(w.isdigit() for w in a), "sizes")
    l, v, limit = map(int, a)
    need(1 <= l <= 2000 and 1 <= v <= 2000 and limit <= 1000000, "sizes range")
    sl += l
    sv += v
    ids = set()
    for _ in range(l):
        x = row()
        need(x[0] not in ids, "letter repeated")
        ids.add(x[0])
    used = set()
    for _ in range(v):
        x = row()
        need((x[1], int(x[2])) not in used, "two vans at one minute")
        used.add((x[1], int(x[2])))
need(sl <= 10000 and sv <= 10000, "sum too large")

need(AT == len(DATA), "extra lines at the end")
