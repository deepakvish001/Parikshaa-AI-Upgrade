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
    need(set(c) == {"experts", "senior", "questions"}, "experts, senior and questions")
    need(1 <= len(c["questions"]) <= 200, "1 to 200 questions")
    total += len(c["questions"])
    for q in c["questions"]:
        need(set(q) == {"q", "crop", "votes"} and len(q["votes"]) <= 9, "q, crop and at most 9 votes")
        need(len({v["who"] for v in q["votes"]}) == len(q["votes"]), "nobody votes twice")
        need(all(v["label"] for v in q["votes"]), "a vote has a label")
need(total <= 5000, "at most 5000 questions")

need(AT == len(DATA), "extra lines at the end")
