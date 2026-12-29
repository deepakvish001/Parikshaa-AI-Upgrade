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
    need(set(c) == {"request", "max_steps", "replies", "results"}, "request, max_steps, replies and results")
    need(1 <= c["max_steps"] <= 30 and 1 <= len(c["replies"]) <= 40, "max_steps or the number of replies")
    for r in c["replies"]:
        need(isinstance(r, dict) and not ("answer" in r and "tool" in r), "one kind of reply")
        need("tool" not in r or r["tool"] in c["results"] and isinstance(r["args"], dict), "a tool with its args and a result")
        need("answer" not in r or isinstance(r["answer"], str) and len(r["answer"]) <= 100, "a text as the answer")

need(AT == len(DATA), "extra lines at the end")
