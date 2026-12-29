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
    need(set(c) == {"now", "grace", "files", "parts"} and 0 <= c["now"] <= 1000000 and 0 <= c["grace"] <= 10000, "now and grace")
    need(len(c["files"]) <= 60 and len({f["id"] for f in c["files"]}) == len(c["files"]) and len(c["parts"]) <= 300, "a size out of range")
    need(all(0 <= f["changed"] <= c["now"] and f["rev"] >= 1 for f in c["files"]), "changed lies before now")
    cuts = {}
    for p in c["parts"]:
        need(1 <= p["part"] <= p["of"] <= 20, "part and of out of range")
        need(cuts.setdefault((p["file"], p["rev"]), p["of"]) == p["of"], "one of for each revision")

need(AT == len(DATA), "extra lines at the end")
