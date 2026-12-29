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
    need(set(c) == {"start", "request", "most", "desks"} and 0 <= c["most"] <= 20, "start, request, most and desks")
    need(1 <= len(c["desks"]) <= 6 and c["start"] in c["desks"], "the desks")
    for replies in c["desks"].values():
        need(1 <= len(replies) <= 8, "1 to 8 replies")
        for r in replies:
            need(set(r) in ({"answer"}, {"to", "facts", "note"}), "a reply")
            for v in r.get("facts", {}).values():
                need(v is None or isinstance(v, str) or type(v) is int, "a fact")

need(AT == len(DATA), "extra lines at the end")
