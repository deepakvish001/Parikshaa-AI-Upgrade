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
    need(set(c) == {"examples", "golden", "callbacks", "limit"}, "examples, golden, callbacks and limit")
    need(len(c["examples"]) <= 20 and len(c["golden"]) <= 400 and 1 <= c["limit"] <= 100, "sizes and limit")
    total += len(c["golden"])
    for q in c["examples"] + c["golden"]:
        need(1 <= len(q["text"].split()) <= 20 and any(ch.isalnum() for ch in q["text"]), "1 to 20 words")
        need(q["call"] is None or q["call"] != "", "a call or null")
    need(all(isinstance(g["passed"], bool) for g in c["golden"]), "passed is true or false")
    back = c["callbacks"]
    need(len(back) <= 500, "at most 500 callbacks")
    fine = set()
    for x in back:
        path = []
        while x in back and x not in fine:
            need(len(path) <= 500, "no circle")
            path.append(x)
            x = back[x]
        fine.update(path)
need(total <= 6000, "at most 6000 questions")

need(AT == len(DATA), "extra lines at the end")
