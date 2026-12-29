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
    need(set(c) == {"kinds", "calls", "owner"}, "kinds, calls and owner")
    need(len(c["kinds"]) <= 12 and all(v in ("read", "write") for v in c["kinds"].values()), "kinds are read or write")
    need(len(c["calls"]) <= 30, "at most 30 calls")
    ids = [x["id"] for x in c["calls"]]
    need(len(set(ids)) == len(ids), "ids differ")
    need(all(set(x) == {"id", "tool", "args", "gives"} for x in c["calls"]), "a call has id, tool, args and gives")
    need(all(v in ("yes", "no") for v in c["owner"].values()), "the owner says yes or no")

need(AT == len(DATA), "extra lines at the end")
