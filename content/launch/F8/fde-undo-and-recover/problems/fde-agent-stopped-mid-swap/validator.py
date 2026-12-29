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
    need(set(c) == {"plan", "journal", "standing", "stops"}, "plan, journal, standing and stops")
    names = [p["step"] for p in c["plan"]]
    need(1 <= len(names) <= 12 and len(set(names)) == len(names), "1 to 12 different steps")
    need(len(c["journal"]) <= 48 and len(c["stops"]) <= 10, "too many lines or stops")
    last = {}
    for i, (step, at) in enumerate(c["journal"]):
        need(step in names, "the journal names a step of the plan")
        need(at in {None: ("start",), "start": ("done", "undone"), "done": ("undo",), "undo": ("undone", "done"), "undone": ()}[last.get(step)], "the lines of a step follow each other")
        need(at not in ("start", "undo") or all(v in ("done", "undone") for v in last.values()), "only one step is open")
        last[step] = at
    for n in names:
        if last.get(n) not in ("start", "undo"):
            need((n in c["standing"]) == (last.get(n) == "done"), "a settled step stands as the journal says")
    need(set(c["standing"]) <= set(names), "standing names steps of the plan")
    need(len({k for k, _ in c["stops"]}) == len(c["stops"]) and all(1 <= k <= 100 and w in ("before", "after") for k, w in c["stops"]), "stops out of range")

need(AT == len(DATA), "extra lines at the end")
