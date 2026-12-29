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
def num(v):
    p = v.split(".")
    need(len(p) == 3 and all(x.isdigit() and 0 <= int(x) <= 40 and str(int(x)) == x for x in p), "a version has three numbers from 0 to 40")
    return tuple(map(int, p))
t = ints(1, 1, 200)[0]
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"changes", "runs", "goes_to", "parts"}, "changes, runs, goes_to and parts")
    need(num(c["runs"]) < num(c["goes_to"]), "runs is older than goes_to")
    rows = c["changes"]
    need(len(rows) <= 60, "at most 60 changes")
    by = {r["id"]: r for r in rows}
    need(len(by) == len(rows), "ids differ")
    seen = set()
    for r in rows:
        num(r["in"])
        need(set(r) - {"inside", "undoes"} == {"id", "in", "part", "kind", "text"}, "the fields of a change")
        need(r["kind"] in ("act", "new", "fixed"), "kind")
        if "undoes" in r:
            o = by.get(r["undoes"])
            need(o is not None and o is not r and "undoes" not in o and o["id"] not in seen and num(o["in"]) <= num(r["in"]), "undoes")
            seen.add(o["id"])

need(AT == len(DATA), "extra lines at the end")
