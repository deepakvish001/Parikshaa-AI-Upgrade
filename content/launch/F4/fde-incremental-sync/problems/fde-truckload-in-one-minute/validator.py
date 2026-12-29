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
    need(set(c) == {"runs"} and 1 <= len(c["runs"]) <= 8, "1 to 8 runs")
    now, last = "", {}
    for changes in c["runs"]:
        need(len(changes) <= 30, "up to 30 changes in a run")
        for x in changes:
            need(set(x) == {"lot", "bags", "changed_at"}, "lot, bags and changed_at")
            need(re.fullmatch(r"\d{4}-\d\d-\d\d \d\d:\d\d", x["changed_at"]) is not None, "a minute")
            need(x["changed_at"] >= now, "a minute that is over")
            now = x["changed_at"]
            need(last.get(x["lot"]) != now, "two changes of a lot in one minute")
            last[x["lot"]] = now

need(AT == len(DATA), "extra lines at the end")
