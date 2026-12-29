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
    need(set(c) == {"guests", "events"} and len(c["guests"]) <= 12000 and len(c["events"]) <= 12000, "guests and events, at most 12000 each")
    low = []
    for g in c["guests"]:
        need(len(g) == 2 and all(x == x.strip() and x != "" for x in g), "a guest is a name and a town")
        low.append((g[0].casefold(), g[1].casefold()))
    where, free = {}, [True] * len(low)
    for i, k in enumerate(low):
        where.setdefault(k, set()).add(i)
    for e in c["events"]:
        if isinstance(e, int):
            need(0 <= e < len(low) and not free[e], "an envelope that is not in the box comes out")
            free[e] = True
            where[low[e]].add(e)
        else:
            need(len(e) == 2, "an envelope is a name and a town")
            some = where.get((e[0].casefold(), e[1].casefold()))
            if some:
                i = min(some)
                some.remove(i)
                free[i] = False

need(AT == len(DATA), "extra lines at the end")
