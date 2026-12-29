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
    need(set(c) == {"prices", "calls"}, "prices and calls")
    for p in c["prices"].values():
        need({"input", "output"} <= set(p) <= {"input", "output", "cached"}, "a price list has input, output and perhaps cached")
        need(all(type(v) is int and 0 <= v <= 1000000 for v in p.values()), "a price is out of range")
    need(len(c["calls"]) <= 300, "at most 300 calls")
    for x in c["calls"]:
        need(set(x) == {"doubt", "model", "usage"} and x["model"] in c["prices"], "a call has doubt, usage and a known model")
        u = x["usage"]
        if u is not None:
            need(0 <= (u.get("cached") or 0) <= u["input"] <= 200000 and 0 <= u["output"] <= 20000, "usage out of range")

need(AT == len(DATA), "extra lines at the end")
