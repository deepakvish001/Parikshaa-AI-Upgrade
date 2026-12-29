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


import json
t = ints(1, 1, 200)[0]
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"results", "gates"}, "results and gates")
    need(len(c["results"]) <= 30 and 1 <= len(c["gates"]) <= 30, "up to 30 kinds, 1 to 30 gates")
    need("all" not in c["results"] and "each" not in c["results"], "all and each are not kinds")
    for r in c["results"].values():
        need(set(r) == {"of", "old", "new"} and 0 <= r["old"] <= r["of"] <= 100000 and 0 <= r["new"] <= r["of"], "counts out of range")
    need(len({g["kind"] for g in c["gates"]}) == len(c["gates"]), "two gates with the same kind")
    for g in c["gates"]:
        need(set(g) <= {"kind", "floor", "drop"} and len(g) >= 2, "a gate has a floor or a drop")
        need(0 <= g.get("floor", 0) <= 100 and 0 <= g.get("drop", 0) <= 100, "floor or drop out of range")

need(AT == len(DATA), "extra lines at the end")
