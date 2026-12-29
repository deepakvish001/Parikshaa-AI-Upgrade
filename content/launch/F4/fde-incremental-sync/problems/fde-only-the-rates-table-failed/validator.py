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
    need(set(c) == {"tables", "nights"}, "tables and nights")
    need(1 <= len(c["tables"]) <= 12 and 1 <= len(c["nights"]) <= 6, "out of range")
    before = []
    for x in c["tables"]:
        need(x["name"] not in before, "a table stands twice")
        need(len(x["needs"]) <= 4 and len(set(x["needs"])) == len(x["needs"]), "up to 4 different needs")
        need(all(p in before for p in x["needs"]), "a table must stand after what it needs")
        before.append(x["name"])
    for plan in c["nights"]:
        need(sorted(plan) == sorted(before), "a night speaks about every table")
        for w in plan.values():
            need(len(w) == 1 and list(w)[0] in ("mark", "error", "down"), "mark, error or down")
            if "mark" in w:
                need(w["mark"] is None or (type(w["mark"]) is int and w["mark"] >= 1), "a mark is null or at least 1")

need(AT == len(DATA), "extra lines at the end")
