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
    need(set(c) == {"fields", "nights"}, "fields and nights")
    need(1 <= len(c["fields"]) <= 6 and len(set(c["fields"])) == len(c["fields"]), "1 to 6 different fields")
    need("lot" not in c["fields"] and "printed_at" not in c["fields"], "lot and printed_at are not among the fields")
    need(1 <= len(c["nights"]) <= 6, "1 to 6 nights")
    for rows in c["nights"]:
        lots = [r["lot"] for r in rows]
        need(len(rows) <= 25 and len(set(lots)) == len(lots), "up to 25 rows, each lot once")
        for r in rows:
            for v in r.values():
                need(v is None or type(v) in (int, str), "values are numbers, texts or null")

need(AT == len(DATA), "extra lines at the end")
