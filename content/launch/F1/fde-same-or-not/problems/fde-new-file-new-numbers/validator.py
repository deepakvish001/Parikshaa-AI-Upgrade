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
    need(set(c) == {"old", "groups", "next_number"}, "old, groups and next_number")
    need(len(c["old"]) <= 600 and len(c["groups"]) <= 300, "too many records or groups")
    need(all(1 <= len(g) <= 60 for g in c["groups"]), "1 to 60 keys in a group")
    keys = [k for g in c["groups"] for k in g]
    need(len(keys) == len(set(keys)) and all(isinstance(k, str) for k in keys), "every key is in one group")
    need(all(type(v) is int and 1 <= v < c["next_number"] for v in c["old"].values()), "a number out of range")
    need(1 <= c["next_number"] <= 100000, "next_number out of range")

need(AT == len(DATA), "extra lines at the end")
