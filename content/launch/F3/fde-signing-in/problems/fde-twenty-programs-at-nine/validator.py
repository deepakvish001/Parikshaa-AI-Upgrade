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
t = ints(1, 1, 100)[0]
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"drops", "signins", "programs"}, "drops, signins and programs")
    need(len(c["drops"]) <= 10 and all(0 <= d <= 2000 for d in c["drops"]), "drops")
    need(1 <= len(c["signins"]) <= 20 and 1 <= len(c["programs"]) <= 40, "1 to 20 sign-ins, 1 to 40 programs")
    for s in c["signins"]:
        need(set(s) == {"takes", "ok"} and 1 <= s["takes"] <= 100 and isinstance(s["ok"], bool), "a sign-in")
    for p in c["programs"]:
        need(set(p) == {"at", "takes"} and 0 <= p["at"] <= 1000 and 1 <= p["takes"] <= 100, "a program")

need(AT == len(DATA), "extra lines at the end")
