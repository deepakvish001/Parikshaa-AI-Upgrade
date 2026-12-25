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


limit, q = ints(2, 1)
need(limit <= 10 and q <= 2000, "limit or q is too large")
names = set()
for _ in range(q):
    w = line().split()
    if w and w[0] == "add":
        need(len(w) == 4 and w[1].isalnum() and len(w[1]) <= 8 and w[1] not in names, "bad add")
        names.add(w[1])
        need(1 <= int(w[2]) <= 3 and 0 <= int(w[3]) <= 3, "bad tries or boom")
    else:
        need(len(w) == 2 and w[0] in ("ok", "fail") and 0 <= int(w[1]) <= 100000, "bad command")

need(AT == len(DATA), "extra lines at the end")
