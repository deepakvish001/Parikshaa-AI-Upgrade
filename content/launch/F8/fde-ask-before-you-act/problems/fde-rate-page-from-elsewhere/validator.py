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
    need(set(c) == {"rules", "url", "pages"}, "rules, url and pages")
    need(len(c["rules"]) <= 8 and len(c["pages"]) <= 13, "too many rules or pages")
    for r in c["rules"]:
        need(set(r) == {"host", "path"} and r["host"] == r["host"].lower() and not r["host"].endswith("."), "a rule's host")
        need(r["path"] == "/" or (r["path"].startswith("/") and not r["path"].endswith("/")), "a rule's path")
    for u in [c["url"], *c["pages"]]:
        need(1 <= len(u) <= 200 and "://" in u and "[" not in u and "]" not in u, "a full address")
    for p in c["pages"].values():
        moved = p["status"] in (301, 302, 303, 307, 308)
        need(moved == ("to" in p), "a redirect says where to")
        need(not moved or "://" in p["to"].split("?")[0] or p["to"].startswith("/") or p["to"] == "", "to is an address or begins with a slash")

need(AT == len(DATA), "extra lines at the end")
