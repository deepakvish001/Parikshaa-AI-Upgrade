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
t = ints(1, 1, 200)[0]
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"talk", "gap", "names"} and 0 <= c["gap"] <= 10000, "talk, gap and names")
    need(set(c["names"]) == {"rule", "group", "ask"}, "three lists of names")
    every = [w for v in c["names"].values() for w in v]
    need(all(re.fullmatch(r"[a-z0-9-]+( [a-z0-9-]+)*", w) for w in every), "names in small letters")
    need(not any(a != b and " " + a + " " in " " + b + " " for a in every for b in every) and len(set(every)) == len(every), "no name inside another")
    need(1 <= len(c["talk"]) <= 60 and c["talk"][-1]["who"] == "student", "the last message is the student's")
    need(all(set(m) == {"who", "at", "text"} and m["who"] in ("student", "helper") for m in c["talk"]), "a message's fields")
    need(all(a["at"] <= b["at"] for a, b in zip(c["talk"], c["talk"][1:])), "times go up")

need(AT == len(DATA), "extra lines at the end")
