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
    need(set(c) == {"overlap", "mark", "portal", "entries", "runs"}, "overlap, mark, portal, entries and runs")
    need(0 <= c["overlap"] <= 120 and c["mark"] >= 0 and len(c["entries"]) <= 60 and 1 <= len(c["runs"]) <= 8, "out of range")
    need(c["runs"] == sorted(c["runs"]) and c["mark"] <= c["runs"][0], "runs go forward and start after the mark")
    last, rev = 0, {}
    known = {}
    for e in c["entries"]:
        need(set(e) == {"lot", "rev", "opened_at", "bags", "saved_at"}, "the fields of an entry")
        need(e["saved_at"] >= last, "entries in the order of saving")
        last = e["saved_at"]
        need(0 <= e["saved_at"] - e["opened_at"] <= c["overlap"] and e["opened_at"] >= 0, "a form is open for at most overlap minutes")
        key = (e["lot"], e["rev"])
        if key in known:
            need(known[key] == e, "a repeated entry must be equal")
        else:
            need(e["rev"] == rev.get(e["lot"], 0) + 1, "rev counts 1, 2, 3")
            rev[e["lot"]], known[key] = e["rev"], e
    for lot, r in c["portal"].items():
        need(r == max([e["rev"] for e in c["entries"] if e["lot"] == lot and e["saved_at"] <= c["mark"]], default=0), "the portal holds what was saved up to the mark")

need(AT == len(DATA), "extra lines at the end")
