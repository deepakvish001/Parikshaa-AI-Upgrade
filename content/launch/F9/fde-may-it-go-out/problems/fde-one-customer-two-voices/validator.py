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
    need(set(c) == {"plan", "messages"} and set(c["plan"]) == {"release", "always_new", "always_old"}, "plan and messages")
    for name in ("always_new", "always_old"):
        need(len(c["plan"][name]) <= 20 and all(isinstance(x, str) and x.strip() for x in c["plan"][name]), "up to 20 IDs in a list")
    need(1 <= len(c["messages"]) <= 200, "1 to 200 messages")
    for m in c["messages"]:
        need(set(m) == {"id", "customer", "share"} and 0 <= m["share"] <= 10000, "a message has id, customer and share")
        need(m["customer"] is None or m["customer"].strip() != "", "the customer is null or an ID")

need(AT == len(DATA), "extra lines at the end")
