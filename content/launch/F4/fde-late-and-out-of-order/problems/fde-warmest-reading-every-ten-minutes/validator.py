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
    need(set(c) == {"messages", "size", "wait", "ahead"}, "messages, size, wait, ahead")
    need(1 <= c["size"] <= 60 and 0 <= c["wait"] <= 120 and 0 <= c["ahead"] <= 10, "size, wait or ahead out of range")
    need(len(c["messages"]) <= 2000, "2000 messages at most")
    last = 0
    for m in c["messages"]:
        need(set(m) == {"id", "at", "made", "temp"}, "the four fields")
        need(last <= m["at"] <= 10**6 and 0 <= m["made"] <= 10**6 and -80 <= m["temp"] <= 60, "a value out of range")
        last = m["at"]
    need(len({m["id"] for m in c["messages"]}) == len(c["messages"]), "every id once")

need(AT == len(DATA), "extra lines at the end")
