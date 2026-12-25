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


(q,) = ints(1, 1, 1000)
need_count = {"1": 1, "2": 3, "4": 2, "5": 0}
for _ in range(q):
    row = line()
    need(1 <= len(row) <= 200 and all(32 <= ord(c) < 127 for c in row), "bad line")
    kind, *v = row.split("|")
    need(kind in ("1", "2", "3", "4", "5"), "bad kind")
    need(kind == "3" or len(v) == need_count[kind], "wrong number of values")
    if kind == "2":
        need(v[2].lstrip("-").isdigit() and str(int(v[2])) == v[2] and -10**6 <= int(v[2]) <= 10**6, "bad price")

need(AT == len(DATA), "extra lines at the end")
