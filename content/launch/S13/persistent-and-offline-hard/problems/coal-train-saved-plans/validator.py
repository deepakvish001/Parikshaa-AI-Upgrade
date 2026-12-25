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


q = ints(1, 1, 6 * 10**4)[0]
size = [0]
asked = 0
for _ in range(q):
    e = ints(None, 0)
    need(1 <= e[0] <= 6 and len(e) == (2 if 3 <= e[0] <= 5 else 3), "a line has the wrong form")
    need(e[1] < len(size), "the plan must exist already")
    if e[0] == 6:
        need(e[2] <= 10**12, "w is out of range")
        asked += 1
        continue
    if e[0] <= 2:
        need(1 <= e[2] <= 10**6, "x is out of range")
        size.append(size[e[1]] + 1)
    elif e[0] <= 4:
        need(size[e[1]] > 0, "a wagon is taken from an empty train")
        size.append(size[e[1]] - 1)
    else:
        size.append(size[e[1]])
need(asked > 0, "there must be a question")

need(AT == len(DATA), "extra lines at the end")
