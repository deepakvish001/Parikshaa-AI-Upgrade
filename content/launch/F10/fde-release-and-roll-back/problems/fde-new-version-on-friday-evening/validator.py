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
    need(set(c) == {"rules", "minutes"}, "rules and minutes")
    r = c["rules"]
    need(set(r) == {"window", "enough", "least", "times", "bad", "good", "ignore"}, "the rules")
    need(all(1 <= r[k] <= 30 for k in ("window", "bad", "good")), "window, bad or good out of range")
    need(0 <= r["enough"] <= 10**5 and 1 <= r["least"] <= 1000 and 1 <= r["times"] <= 10, "enough, least or times out of range")
    need(1 <= len(c["minutes"]) <= 150, "1 to 150 minutes")
    for pair in c["minutes"]:
        need(len(pair) == 2, "a pair of reports")
        for g in pair:
            need(set(g) == {"tries", "errors"} and 0 <= g["tries"] <= 10**6, "a report")
            need(all(type(v) is int and v >= 0 for v in g["errors"].values()) and sum(g["errors"].values()) <= g["tries"], "errors")

need(AT == len(DATA), "extra lines at the end")
