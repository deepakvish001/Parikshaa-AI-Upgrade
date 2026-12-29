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
t = ints(1, 1, 60)[0]
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"parts", "calls", "ttl", "least", "price", "cached_price"}, "the six names of a case")
    need(1 <= len(c["parts"]) <= 5 and len(set(c["parts"])) == len(c["parts"]), "1 to 5 different parts")
    need(0 <= c["ttl"] <= 10 ** 5 and 0 <= c["least"] <= 10 ** 4, "ttl or least out of range")
    need(0 <= c["cached_price"] <= c["price"] <= 10 ** 6, "a price is out of range")
    need(len(c["calls"]) <= 40, "at most 40 calls")
    before, size = 0, {}
    for x in c["calls"]:
        need(before <= x["at"] <= 10 ** 6, "calls are in the order of time")
        before = x["at"]
        need(set(x["parts"]) == set(c["parts"]) and 1 <= x["question"] <= 10 ** 4, "every call has every part and a question")
        for p, (v, n) in x["parts"].items():
            need(1 <= n <= 10 ** 5 and size.setdefault((p, v), n) == n, "the same version has the same tokens")

need(AT == len(DATA), "extra lines at the end")
