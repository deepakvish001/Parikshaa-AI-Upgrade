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
    need(set(c) == {"questions", "before", "after", "k"}, "questions, before, after and k")
    ids = [q["id"] for q in c["questions"]]
    need(len(ids) <= 100 and len(set(ids)) == len(ids) and 1 <= c["k"] <= 30, "questions or k")
    for q in c["questions"]:
        need(set(q) == {"id", "lang", "needs"} and q["lang"] != "all" and len(q["needs"]) <= 5, "a question")
        need(all(1 <= len(x) <= 4 and len(set(x)) == len(x) for x in q["needs"]), "1 to 4 different ids in a need")
    for run in (c["before"], c["after"]):
        need(set(run) <= set(ids), "results of an unknown question")
        need(all(len(r) <= 30 and len(set(r)) == len(r) for r in run.values()), "results")

need(AT == len(DATA), "extra lines at the end")
