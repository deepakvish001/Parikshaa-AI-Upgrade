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
    need(set(c) == {"travellers", "room", "style", "repeats", "before", "after"}, "the six keys of a case")
    need(len(c["travellers"]) <= 60 and 0 <= c["room"] <= 20000 and 0 <= c["repeats"] <= 3, "travellers, room or repeats out of range")
    need(all(isinstance(x, dict) and isinstance(x.get("ref"), str) for x in c["travellers"]), "each traveller has a ref")
    need(len({x["ref"] for x in c["travellers"]}) == len(c["travellers"]), "no ref twice")
    need(c["style"] in ("tight", "spaced", "lines"), "a known style")
    need(isinstance(c["before"], dict) and isinstance(c["after"], dict) and "travellers" not in {**c["before"], **c["after"]}, "before and after are objects without travellers")

need(AT == len(DATA), "extra lines at the end")
