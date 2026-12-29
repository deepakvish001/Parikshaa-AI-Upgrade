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


import re
q = ints(1, 1, 2000)[0]
size = {"size": 0, "get": 1, "take": 2, "page": 1, "log": 0}
pages, asked = {}, 0
for _ in range(q):
    parts = line().split(" ")
    need(len(parts) >= 2 and re.fullmatch(r"[a-z0-9_-]{1,12}", parts[1]), "a command and a name")
    name, who, a = parts[0], parts[1], parts[2:]
    numbers = a[:2]
    need(all(x.isdigit() and str(int(x)) == x for x in numbers), "whole numbers")
    n = [int(x) for x in numbers]
    if name == "open":
        need(len(n) == 2 and 1 <= n[0] <= 20 and n[1] <= 60 and len(a) == 2 + n[1], "a size, a count and the items")
        need(all(re.fullmatch(r"[a-z0-9_-]{1,12}", x) and x not in ("none", "-") for x in a[2:]), "an item")
        pages[who] = (n[1] + n[0] - 1) // n[0]
        continue
    need(name in size and len(a) == size[name] and who in pages, "a question to an open name")
    need(name not in ("get", "take") or n[0] <= 100000, "a place")
    need(name != "take" or n[1] <= 1000, "a count")
    need(name != "page" or 1 <= n[0] <= pages[who], "a page that exists")
    asked += 1
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
