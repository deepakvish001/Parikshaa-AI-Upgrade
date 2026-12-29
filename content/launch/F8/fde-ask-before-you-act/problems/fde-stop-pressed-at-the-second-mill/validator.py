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
    need(set(c) == {"stop", "takes", "mills"}, "stop, takes and mills")
    need(c["stop"] is None or 0 <= c["stop"] <= 5000, "stop out of range")
    need(1 <= c["takes"] <= 20 and len(c["mills"]) <= 15, "takes or mills out of range")
    need(len({m["name"] for m in c["mills"]}) == len(c["mills"]), "the names differ")
    for m in c["mills"]:
        need(set(m) == {"name", "lines", "busy", "sends"}, "name, lines, busy and sends")
        need(len(m["lines"]) <= 8 and len(m["busy"]) <= 4 and len(m["sends"]) <= 4, "a list too long")
        need(all(1 <= w <= 60 for w in m["busy"]) and all(s in ("ok", "lost", "late") for s in m["sends"]), "a wait or a send out of range")

need(AT == len(DATA), "extra lines at the end")
