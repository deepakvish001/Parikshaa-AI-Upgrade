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
def formats(xs, lo):
    need(lo <= len(xs) <= 12 and len(set(xs)) == len(xs) and all(type(x) is int and 1 <= x <= 99 for x in xs), "a list of formats")
t = ints(1, 1, 200)[0]
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"server", "machines", "away_days"}, "server, machines and away_days")
    formats(c["server"], 1)
    need(len(c["machines"]) <= 40 and 0 <= c["away_days"] <= 100, "machines or away_days out of range")
    need(len({m["name"] for m in c["machines"]}) == len(c["machines"]), "names differ")
    for m in c["machines"]:
        need(set(m) == {"name", "seen", "reads", "fallback"} and 0 <= m["seen"] <= 1000, "a machine")
        formats(m["reads"], 0)
        if m["fallback"] is not None:
            formats(m["fallback"], 0)

need(AT == len(DATA), "extra lines at the end")
