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


import json, re
t = ints(1, 1, 200)[0]
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"ref", "lines"} and isinstance(c["ref"], str) and len(c["lines"]) <= 4000, "ref and lines")
    owner, holder = {}, {}
    for x in c["lines"]:
        m = re.fullmatch(r"\d\d:\d\d:\d\d\.\d{3} ([a-z]+)((?: [a-z]+=[^ =]+)*?) msg=(.*)", x)
        need(m is not None and " msg=" not in m.group(2), "a line of the log")
        pairs = [p.split("=") for p in m.group(2).split()]
        f = dict(pairs)
        need(len(f) == len(pairs) and "msg" not in f, "each field once")
        if "ref" in f and "order" in f:
            need(owner.setdefault(f["order"], f["ref"]) == f["ref"], "an order has one ref")
        if "order" in f and "exch" in f:
            need(holder.setdefault(f["exch"], f["order"]) == f["order"], "an exch has one order")
        need(not ("ref" in f and "exch" in f), "ref and exch never stand together")

need(AT == len(DATA), "extra lines at the end")
