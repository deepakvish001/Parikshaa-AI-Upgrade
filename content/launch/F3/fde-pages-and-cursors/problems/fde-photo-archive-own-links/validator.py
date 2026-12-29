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
    need(set(c) == {"start", "pages"}, "start and pages")
    need(1 <= len(c["pages"]) <= 40, "1 to 40 pages")
    seen, at = set(), c["start"]
    while at is not None:
        need(at in c["pages"] and at not in seen, "the links lead from page to page and end")
        seen.add(at)
        page = c["pages"][at]
        need(len(page["photos"]) <= 20 and all(1 <= p <= 10**6 for p in page["photos"]), "photos")
        rels = [l["rel"] for l in page.get("links", [])]
        need(len(rels) == len(set(rels)) and set(rels) <= {"self", "first", "prev", "next", "last"}, "links")
        at = {l["rel"]: l["href"] for l in page.get("links", [])}.get("next")
    need(len(seen) == len(c["pages"]), "every page is on the way")

need(AT == len(DATA), "extra lines at the end")
