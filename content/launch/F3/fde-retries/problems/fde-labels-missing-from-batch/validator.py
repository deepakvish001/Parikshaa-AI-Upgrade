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
for _ in range(ints(1, 1, 200)[0]):
    c = json.loads(line())
    need(set(c) == {"refs", "size", "rounds", "parts", "calls"}, "refs, size, rounds, parts and calls")
    need(len(c["refs"]) <= 200 and all(isinstance(r, str) and r for r in c["refs"]), "at most 200 references")
    need(1 <= c["size"] <= 50 and 1 <= c["rounds"] <= 10, "size or rounds out of range")
    need(set(c["parts"]) <= set(c["refs"]), "a part that is not in the sheet")
    for plan in c["parts"].values():
        need(all(s is None or s == 0 or 200 == s or 400 <= s <= 599 for s in plan), "a part's status")
    for k, s in c["calls"].items():
        need(int(k) >= 1 and (s == 0 or 400 <= s <= 599), "a call's status")

need(AT == len(DATA), "extra lines at the end")
