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
total = 0
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"log", "old", "new"}, "log, old and new")
    need(len(c["log"]) <= 3000, "at most 3000 entries")
    total += len(c["log"])
    need(1 <= c["old"]["v"] <= c["new"]["v"] <= 50, "versions of the runs")
    inside, last = set(), 1
    at = {"old": set(), "new": set()}
    for e in c["log"]:
        need(last <= e["v"] <= 50, "v in order, 1 to 50")
        last = e["v"]
        if e["op"] == "add":
            need(e["id"] not in inside and e["text"] and e["answer"], "add a question from outside, with text and answer")
            inside.add(e["id"])
        elif e["op"] == "fix":
            need(e["id"] in inside and ("text" in e or "answer" in e), "fix a question of the set")
        else:
            need(e["op"] == "retire" and e["id"] in inside, "retire a question of the set")
            inside.discard(e["id"])
        for run in at:
            if last <= c[run]["v"]:
                at[run] = set(inside)
    for run in at:
        need(set(c[run]["passed"]) <= at[run] and len(set(c[run]["passed"])) == len(c[run]["passed"]), "passed ids are in the version")
need(total <= 20000, "at most 20000 entries")

need(AT == len(DATA), "extra lines at the end")
