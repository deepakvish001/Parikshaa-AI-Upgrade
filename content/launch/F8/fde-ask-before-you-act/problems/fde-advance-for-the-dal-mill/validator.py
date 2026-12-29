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
    need(set(c) == {"step", "people", "events"}, "step, people and events")
    need(set(c["step"]) == {"amount", "asked_by", "two_from"}, "amount, asked_by and two_from")
    need(1 <= c["step"]["amount"] <= 10**9 and 1 <= c["step"]["two_from"] <= 10**9, "an amount out of range")
    need(len(c["people"]) <= 10 and len(c["events"]) <= 60, "too many people or events")
    logins = [x for p in c["people"].values() for x in p["logins"]]
    need(len(set(logins)) == len(logins), "a login belongs to one person")
    need(all(0 <= p["up_to"] <= 10**9 for p in c["people"].values()), "up_to out of range")
    for e in c["events"]:
        need(e == {"edit": True} or (set(e) == {"login", "say"} and e["say"] in ("yes", "no", "back")), "an edit or a tap")

need(AT == len(DATA), "extra lines at the end")
