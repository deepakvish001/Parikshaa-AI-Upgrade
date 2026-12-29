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


import json, re
FORM = r"\d{4}-\d\d-\d\d \d\d:\d\d:\d\d"
t = ints(1, 1, 200)[0]
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"stores", "visits"}, "stores and visits")
    need(1 <= len(c["stores"]) <= 4 and 1 <= len(c["visits"]) <= 8, "out of range")
    for changes in c["stores"].values():
        need(len(changes) <= 30, "up to 30 changes")
        times = [x["changed_at"] for x in changes]
        need(all(re.fullmatch(FORM, x) for x in times) and times == sorted(times), "times oldest first")
    last, ours = {}, ""
    for v in c["visits"]:
        need(v["store"] in c["stores"], "an unknown store")
        need(re.fullmatch(FORM, v["served_at"]) and re.fullmatch(FORM, v["our_now"]), "a time")
        need(v["our_now"] >= ours and v["served_at"] >= last.get(v["store"], ""), "clocks do not go back")
        ours, last[v["store"]] = v["our_now"], v["served_at"]

need(AT == len(DATA), "extra lines at the end")
