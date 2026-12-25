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


w, q = ints(2, 1)
need(w <= 100 and q <= 100000, "w or q is too large")
count = 0
lengths = {"1": 2, "2": 3, "3": 3, "4": 4, "5": 2, "6": 2}
for _ in range(q):
    t = line().split()
    need(t and t[0] in lengths and len(t) == lengths[t[0]] and all(x.isdigit() for x in t), "bad line")
    v = list(map(int, t))
    if v[0] == 6:
        need(1 <= v[1] <= count, "no such patient")
        continue
    need(all(1 <= x <= w for x in v[1:3]), "no such ward")
    if v[0] == 4:
        need(1 <= v[3] <= 100, "bad k")
    if v[0] == 1:
        count += 1

need(AT == len(DATA), "extra lines at the end")
