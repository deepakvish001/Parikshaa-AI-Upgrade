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
    need(set(c) == {"most", "orders", "customers"} and 1 <= c["most"] <= 50, "most, orders and customers")
    need(len(c["orders"]) <= 400 and len(c["customers"]) <= 400, "too many orders or customers")
    need(len({o["no"] for o in c["orders"]}) == len(c["orders"]), "an order number twice")
    for o in c["orders"]:
        need(set(o) == {"no", "customer"}, "no and customer")
        need(o["customer"] is None or 1 <= o["customer"] <= 100000, "customer out of range")
    ids = [x[0] for x in c["customers"]]
    need(len(set(ids)) == len(ids) and all(len(x) == 3 and 1 <= x[0] <= 100000 for x in c["customers"]), "a customer is id, name and phone, once")

need(AT == len(DATA), "extra lines at the end")
