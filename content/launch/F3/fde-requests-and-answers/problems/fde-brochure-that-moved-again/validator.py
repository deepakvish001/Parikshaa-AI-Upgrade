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
    need(set(c) == {"url", "limit", "pages"}, "url, limit and pages")
    need(0 <= c["limit"] <= 30 and len(c["pages"]) <= 40, "limit or pages")
    for a in [c["url"], *c["pages"]]:
        need(a.startswith(("http://", "https://")) and a == a.lower() and "#" not in a, "an address")
    for p in c["pages"].values():
        need(200 <= p["status"] <= 599, "a status")
        x = p.get("location") or ""
        need(x == x.lower() and "#" not in x, "a location")

need(AT == len(DATA), "extra lines at the end")
