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
for _ in range(ints(1, 1, 200)[0]):
    c = json.loads(line())
    need(set(c) == {"shops", "base", "top", "limit"}, "shops, base, top and limit")
    need(1 <= c["base"] <= c["top"] <= 900 and 1 <= c["limit"] <= 100, "base, top or limit out of range")
    need(1 <= len(c["shops"]) <= 1000 and len({s["shop"] for s in c["shops"]}) == len(c["shops"]), "1 to 1000 shops with different names")
    for s in c["shops"]:
        need(0 <= s["failed_at"] <= 100000 and 1 <= s["tries"] <= 60 and 0 <= s["draw"] <= 999, "failed_at, tries or draw out of range")
        need(s["retry_after"] is None or 1 <= s["retry_after"] <= 3600, "retry_after out of range")

need(AT == len(DATA), "extra lines at the end")
