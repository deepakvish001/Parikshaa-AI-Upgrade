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
    need(set(c) == {"marked", "wrong_cost", "miss_cost", "asks", "most"}, "the five fields")
    need(len(c["marked"]) <= 1000 and all(0 <= s <= 1000 and isinstance(g, bool) for s, g in c["marked"]), "marked")
    need(1 <= c["wrong_cost"] <= 100 and 1 <= c["miss_cost"] <= 100 and 1 <= c["most"] <= 10, "costs or most")
    need(len(c["asks"]) <= 20, "asks")
    for a in c["asks"]:
        need(len(a) <= 20 and len({i for i, _ in a}) == len(a) and all(0 <= s <= 1000 for _, s in a), "results of an ask")

need(AT == len(DATA), "extra lines at the end")
