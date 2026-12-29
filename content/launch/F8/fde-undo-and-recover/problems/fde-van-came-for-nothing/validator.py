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
    need(set(c) == {"steps", "refuse"}, "steps and refuse")
    need(len(c["steps"]) <= 30 and len(c["refuse"]) <= 5, "too many steps or refusals")
    for s in c["steps"]:
        need(set(s) == {"tool", "arg", "undo"} and isinstance(s["arg"], str), "a step has tool, arg and undo")
        need(s["undo"] is None or s["undo"] != s["tool"], "an undo is another tool")
    undos = {s["undo"] for s in c["steps"]}
    for r in c["refuse"]:
        need(set(r) == {"tool", "arg", "why"} and r["tool"] not in undos, "a refused call has tool, arg and why, and is no undo")

need(AT == len(DATA), "extra lines at the end")
