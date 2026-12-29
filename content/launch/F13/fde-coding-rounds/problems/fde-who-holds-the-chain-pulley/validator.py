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
    need(set(c) == {"tools", "log"}, "tools and log")
    need(len(c["tools"]) <= 40 and len(set(c["tools"])) == len(c["tools"]) and len(c["log"]) <= 301, "too many, or a tool twice")
    seen = {}
    for e in c["log"]:
        need(e["what"] in ("issue", "pass", "return", "scrap", "undo"), "what")
        need(1 <= e["n"] <= 100000 and 1 <= e["day"] <= 366, "n or day out of range")
        need(seen.setdefault(e["n"], e) == e, "one number with two contents")
        need(set(e) == {"n", "day", "what"} | ({"of"} if e["what"] == "undo" else {"tool", "to"} if e["what"] in ("issue", "pass") else {"tool"}), "keys of an entry")
    for e in seen.values():
        if e["what"] == "undo":
            need(1 <= e["of"] < e["n"] and seen.get(e["of"], {"what": ""})["what"] != "undo", "of")

need(AT == len(DATA), "extra lines at the end")
