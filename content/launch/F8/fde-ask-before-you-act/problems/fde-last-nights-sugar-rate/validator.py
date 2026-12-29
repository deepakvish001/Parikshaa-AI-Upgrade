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
    need(set(c) == {"tries", "look", "rates", "answers"}, "tries, look, rates and answers")
    need(1 <= c["tries"] <= len(c["answers"]) <= 10 and 0 <= c["look"] <= 600, "tries, answers or look out of range")
    need(1 <= len(c["rates"]) <= 20 and c["rates"][0][0] == 0, "the first rate holds from second 0")
    need(all(a[0] < b[0] for a, b in zip(c["rates"], c["rates"][1:])), "the rates are in order of time")
    need(all(1 <= r <= 100000 for _, r in c["rates"]), "a rate out of range")
    for a in c["answers"]:
        need(set(a) == {"after", "late", "yes", "good_for"}, "after, late, yes and good_for")
        need(all(0 <= a[k] <= 50000 for k in ("after", "late", "good_for")), "a time out of range")

need(AT == len(DATA), "extra lines at the end")
