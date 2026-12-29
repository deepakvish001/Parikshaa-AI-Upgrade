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
KEYS = {"open": {"file", "rev"}, "answer": {"id", "found", "sources", "used"}, "pass": {"id"}}
stamp = re.compile(r"\d{4}-\d\d-\d\dT\d\d:\d\d")
t = ints(1, 1, 200)[0]
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"file", "rev", "trail"} and 1 <= c["rev"] <= 20 and len(c["trail"]) <= 300, "file, rev and at most 300 lines")
    answers = {}
    for x in c["trail"]:
        need(set(x) == KEYS.get(x.get("kind"), set()) | {"kind", "at", "who"} and stamp.fullmatch(x["at"]), "a line of the trail")
        if x["kind"] == "answer":
            need(answers.setdefault(x["id"], x) == x, "one answer line for an answer, copies aside")
            need(x["id"] != "file" and all(len(s) == 2 for s in x["sources"]), "sources are pairs")
    left = {i: {u for u in a["used"] if u in answers} for i, a in answers.items()}
    while left:
        free = [i for i, used in left.items() if not used & left.keys()]
        need(free, "answers use each other in a circle")
        for i in free:
            del left[i]

need(AT == len(DATA), "extra lines at the end")
