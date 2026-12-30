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
q = ints(1, 2, 2001)[0]
ints(1, 1, 10**6)
last = 0
for _ in range(q - 1):
    w = line().split(" ")
    if w[0] == "stock":
        need(len(w) == 3 and w[1].isalnum() and w[2].isdigit() and 1 <= int(w[2]) <= 1000, "stock, an item, a count")
    elif w[0] == "ask":
        need(len(w) == 5 and w[1].isdigit() and w[2].isalnum() and w[3].isalnum(), "ask, time, sender, key, body")
        need(last <= int(w[1]) <= 10**6, "the time goes back or is too large")
        last = int(w[1])
        b = json.loads(w[4])
        need(sorted(b) == ["count", "item"] and type(b["count"]) is int and 1 <= b["count"] <= 1000 and b["item"].isalnum(), "a bad body")
    else:
        need(w in (["down"], ["up"]), "an unknown line")

need(AT == len(DATA), "extra lines at the end")
