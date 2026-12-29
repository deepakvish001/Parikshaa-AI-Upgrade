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
    need(set(c) == {"messages"} and len(c["messages"]) <= 500, "messages, 500 at most")
    known = {}
    for m in c["messages"]:
        need(set(m) == {"truck", "boot", "n", "door", "temp"}, "the five fields")
        need(isinstance(m["truck"], str) and m["truck"] != "", "a truck")
        need(0 <= m["boot"] <= 1000 and 1 <= m["n"] <= 10**6, "boot or n out of range")
        need(m["door"] in ("open", "shut"), "door")
        need(m["temp"] is None or -40 <= m["temp"] <= 60, "temp out of range")
        need(known.setdefault((m["truck"], m["boot"], m["n"]), m) == m, "a repeat is the same message")

need(AT == len(DATA), "extra lines at the end")
