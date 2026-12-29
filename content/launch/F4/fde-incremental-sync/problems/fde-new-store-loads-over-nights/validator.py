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
    need(set(c) == {"pages", "limit", "takes", "changes", "nights"}, "pages, limit, takes, changes and nights")
    need(1 <= c["pages"] <= 5 and 1 <= c["limit"] <= 10 and 1 <= c["takes"] <= 5000, "out of range")
    need(len(c["changes"]) <= 80 and 1 <= len(c["nights"]) <= 8, "too many")
    times = [x["at"] for x in c["changes"]]
    need(times == sorted(times) and all(x >= 0 for x in times), "changes in order")
    need(c["nights"] == sorted(c["nights"]) and c["nights"][0] >= 0, "nights in order")
    here = set()
    for x in c["changes"]:
        need(set(x) == {"at", "lot", "bags"} and x["lot"] != "", "at, lot and bags")
        if x["bags"] is None:
            need(x["lot"] in here, "only a lot that is there can be emptied")
            here.discard(x["lot"])
        else:
            here.add(x["lot"])

need(AT == len(DATA), "extra lines at the end")
