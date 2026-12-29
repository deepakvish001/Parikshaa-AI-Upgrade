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
    need(set(c) == {"messages", "rounds", "sure", "seed"}, "messages, rounds, sure and seed")
    need(len(c["messages"]) <= 400 and 1 <= c["rounds"] <= 1000 and 1 <= c["sure"] <= 100 and 1 <= c["seed"] <= 10 ** 9, "a number is out of range")
    for m in c["messages"]:
        need(set(m) == {"customer", "old_ok", "new_ok"} and isinstance(m["customer"], str) and m["customer"] != "", "customer, old_ok and new_ok")
        need(isinstance(m["old_ok"], bool) and isinstance(m["new_ok"], bool), "old_ok and new_ok are true or false")
    need(c["rounds"] * len({m["customer"] for m in c["messages"]}) <= 200000, "too many draws")

need(AT == len(DATA), "extra lines at the end")
