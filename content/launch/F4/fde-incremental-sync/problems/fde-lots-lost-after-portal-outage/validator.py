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
    need(set(c) == {"size", "changes", "runs"}, "size, changes and runs")
    need(1 <= c["size"] <= 10 and len(c["changes"]) <= 40 and 1 <= len(c["runs"]) <= 8, "out of range")
    times = [x["changed_at"] for x in c["changes"]]
    need(all(a < b for a, b in zip([0] + times, times)), "times must grow")
    nows = [r["now"] for r in c["runs"]]
    need(nows == sorted(nows), "runs go forward in time")
    for r in c["runs"]:
        for e in r["portal"]:
            need(e in ("ok", "down") or (isinstance(e, int) and 0 <= e <= 20), "an unknown event")

need(AT == len(DATA), "extra lines at the end")
