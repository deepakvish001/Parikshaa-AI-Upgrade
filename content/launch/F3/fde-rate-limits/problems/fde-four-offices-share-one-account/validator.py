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
    need(set(c) == {"limit", "offices", "minutes"} and 1 <= c["limit"] <= 1000000, "limit, offices and minutes")
    need(1 <= len(c["offices"]) <= 20 and 1 <= len(c["minutes"]) <= 60, "offices or minutes out of range")
    names = [o["name"] for o in c["offices"]]
    need(len(names) == len(set(names)) and all(1 <= len(x) <= 20 for x in names), "names all different")
    need(all(set(o) == {"name", "most"} and 1 <= o["most"] <= 1000000 for o in c["offices"]), "most out of range")
    for new in c["minutes"]:
        need(set(new) <= set(names) and all(0 <= v <= 1000000 for v in new.values()), "an unknown office or a number out of range")

need(AT == len(DATA), "extra lines at the end")
