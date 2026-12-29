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
    need(set(c) == {"per_call", "room", "pieces"}, "per_call, room and pieces")
    need(1 <= c["per_call"] <= 200 and 1 <= c["room"] <= 4000, "per_call or room out of range")
    need(1 <= len(c["pieces"]) <= 30, "1 to 30 pieces")
    for p in c["pieces"]:
        need(len(p) == 2 and isinstance(p[0], str) and len(p[0]) <= 400 and p[1] in ("end", "length"), "a piece")

need(AT == len(DATA), "extra lines at the end")
