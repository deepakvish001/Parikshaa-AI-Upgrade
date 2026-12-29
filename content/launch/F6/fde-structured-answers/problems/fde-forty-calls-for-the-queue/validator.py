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
    need(set(c) == {"max_tries", "calls", "chats"} and 1 <= c["max_tries"] <= 8 and 0 <= c["calls"] <= 200, "max_tries or calls out of range")
    need(len(c["chats"]) <= 30 and len({x["id"] for x in c["chats"]}) == len(c["chats"]), "at most 30 chats, no ID twice")
    for x in c["chats"]:
        need(1 <= len(x["replies"]) <= 8, "1 to 8 replies")
        for r in x["replies"]:
            need(r is None or (set(r) == {"request", "errors"} and isinstance(r["request"], dict) and len(set(r["errors"])) == len(r["errors"])), "request and errors, no error twice")

need(AT == len(DATA), "extra lines at the end")
