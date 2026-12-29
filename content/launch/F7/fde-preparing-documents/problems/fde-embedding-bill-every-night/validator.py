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
    need(set(c) == {"batch", "index", "tonight"} and 1 <= c["batch"] <= 50 and len(c["index"]) <= 150, "batch, index or tonight out of range")
    home = {}
    for p in c["index"]:
        need(set(p) == {"id", "manual", "page", "text"} and p["id"] not in home and p["text"], "id, manual, page and text, each ID once")
        home[p["id"]] = p["manual"]
    now = [(m, p) for m, parts in c["tonight"].items() for p in parts or []]
    need(len(now) <= 150 and len({p["id"] for _, p in now}) == len(now), "up to 150 parts tonight, each ID once")
    for m, p in now:
        need(set(p) == {"id", "page", "text"} and p["text"] and home.get(p["id"], m) == m, "id, page and text, and an ID stays in its manual")

need(AT == len(DATA), "extra lines at the end")
