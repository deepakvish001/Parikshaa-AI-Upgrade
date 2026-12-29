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


q = ints(1, 1, 2000)[0]
size = {"use": 1, "shelf": 1, "pack": 2, "each": 2, "sale": 2}
asked = 0
for _ in range(q):
    what, *a = line().split(" ")
    need(what in size and len(a) == size[what], "a command and its words")
    if what == "use":
        need(a[0] in ("rupee", "whole"), "rupee or whole")
        continue
    need(all(x.isdigit() for x in a), "whole numbers")
    need(1 <= int(a[0]) <= 1000000, "paise")
    need(what not in ("pack", "each") or 1 <= int(a[1]) <= 1000, "pieces")
    need(what != "sale" or 0 <= int(a[1]) <= 100, "percent")
    asked += 1
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
