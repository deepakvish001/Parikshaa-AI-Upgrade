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


q = ints(1, 1)[0]
need(q <= 60000, "q is too large")
for _ in range(q):
    p = line().split()
    size = {"add": 3, "remove": 2, "top": 1, "above": 2}
    need(len(p) > 0 and p[0] in size and len(p) == size[p[0]], "bad event")
    if p[0] != "top":
        need(1 <= len(p[1]) <= 7 and p[1].isalnum() and p[1] == p[1].lower() and p[1] != "none", "bad name")
    if p[0] == "add":
        need(-10000 <= int(p[2]) <= 10000, "points out of range")

need(AT == len(DATA), "extra lines at the end")
