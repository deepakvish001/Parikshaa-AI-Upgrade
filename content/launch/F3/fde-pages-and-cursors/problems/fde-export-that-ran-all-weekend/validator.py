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
    need(set(c) == {"most", "pages"} and 1 <= c["most"] <= 100, "most and pages")
    need(1 <= len(c["pages"]) <= 40, "1 to 40 pages")
    at = [p["at"] for p in c["pages"]]
    need(at.count(None) == 1 and len(set(at)) == len(at), "one first page, and every cursor once")
    for p in c["pages"]:
        need(p["next"] is None or p["next"] in at, "next leads to a page")
        need(p["at"] is None or type(p["at"]) in (int, str), "a cursor is a text or a whole number")
        need(len(p["rows"]) <= 20 and all(set(r) == {"no", "title"} for r in p["rows"]), "rows")

need(AT == len(DATA), "extra lines at the end")
