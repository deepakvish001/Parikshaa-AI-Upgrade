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
    need(set(c) == {"old", "new", "uses"}, "old, new and uses")
    for v in ("old", "new"):
        for side in ("request", "answer"):
            need(len(c[v][side]) <= 12, "too many fields")
            for f in c[v][side].values():
                need(f["type"] in ("word", "text", "whole", "yesno") and type(f["must"]) is bool, "type and must")
                need(("words" in f) == (f["type"] == "word"), "words only for the type word")
                w = f.get("words", ["x"])
                need(1 <= len(w) <= 8 and len(set(w)) == len(w), "1 to 8 different words")
    for side in ("request", "answer"):
        u = c["uses"][side]
        need(len(set(u)) == len(u) and set(u) <= set(c["old"][side]), "uses names old fields")
    need(all(x in c["uses"]["request"] for x, f in c["old"]["request"].items() if f["must"]), "every must field is sent")

need(AT == len(DATA), "extra lines at the end")
