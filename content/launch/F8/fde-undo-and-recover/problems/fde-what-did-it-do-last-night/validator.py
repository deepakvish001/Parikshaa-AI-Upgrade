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
    log = json.loads(line())
    need(len(log) <= 300, "at most 300 entries")
    live, seen = set(), set()
    for e in log:
        need(e["kind"] in ("look", "do", "undo") and e["result"] in ("ok", "refused", "no answer"), "an unknown kind or result")
        if e["kind"] == "do":
            need(1 <= e["no"] <= 1000 and e["no"] not in seen, "each no belongs to one do")
            seen.add(e["no"])
            need(("why" in e) == (e["result"] == "refused"), "a why goes with a refusal")
            if e["result"] != "refused":
                live.add(e["no"])
        elif e["kind"] == "undo":
            need(e["of"] in live, "an undo names a step that can still stand")
            if e["result"] == "ok":
                live.discard(e["of"])

need(AT == len(DATA), "extra lines at the end")
