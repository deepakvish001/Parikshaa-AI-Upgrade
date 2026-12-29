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
    need(set(c) == {"percent", "slow_ms", "lines"} and 0 <= c["percent"] <= 100 and 1 <= c["slow_ms"] <= 10000, "percent and slow_ms")
    need(len(c["lines"]) <= 200, "at most 200 lines")
    last = 0
    for x in c["lines"]:
        need(x["n"] > last and x["level"] in ("debug", "info", "warn", "error"), "n grows, a known level")
        last = x["n"]
        need(("ms" in x) == (x["event"] == "end") and (x["event"] != "end" or x["id"] is not None), "end has ms and an id")

need(AT == len(DATA), "extra lines at the end")
