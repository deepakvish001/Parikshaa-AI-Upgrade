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
    need(set(c) == {"fresh", "stale", "msgs"} and 0 <= c["fresh"] <= c["stale"] <= 100000, "fresh and stale")
    need(1 <= len(c["msgs"]) <= 40, "1 to 40 messages")
    before = 0
    for i, m in enumerate(c["msgs"]):
        need(set(m) - {"down"} == {"id", "at", "passenger", "question", "facts", "lang", "prompt", "model"}, "a message")
        need(m["id"] == i + 1 and before <= m["at"] <= 1000000, "id or at")
        need(type(m["facts"]) is dict and m["question"].strip(), "facts or question")
        before = m["at"]

need(AT == len(DATA), "extra lines at the end")
