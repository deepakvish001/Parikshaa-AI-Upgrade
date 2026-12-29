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
import re
t = ints(1, 1, 200)[0]
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"rules", "granted", "calls"}, "rules, granted and calls")
    need(len(c["rules"]) <= 40 and 1 <= len(c["calls"]) <= 60, "0 to 40 rules, 1 to 60 calls")
    for r in c["rules"]:
        need(set(r) == {"call", "needs"} and len(r["needs"]) <= 4, "a rule has call and up to 4 needs")
        need(re.fullmatch(r"[A-Z]+ (/([A-Za-z0-9-]+|\{[a-z]+\}))+", r["call"]) is not None, "a rule's call")
        need(all(re.fullmatch(r"[a-z.]+", w) for w in r["needs"]), "a permission")
    need(re.fullmatch(r"[a-z. ]*", c["granted"]) is not None, "granted")
    for call in c["calls"]:
        need(re.fullmatch(r"[A-Z]+ (/[A-Za-z0-9-]+)+(\?[^ ]*)?", call) is not None, "a call")

need(AT == len(DATA), "extra lines at the end")
