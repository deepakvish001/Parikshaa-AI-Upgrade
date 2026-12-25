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


q = ints(1, 1, 500)[0]
size = 0
for _ in range(q):
    t = line().split(" ")
    if t[0] == "push":
        need(len(t) == 3 and t[1] in ("add", "off", "half", "cap") and t[2].isdigit() and int(t[2]) <= 1000, "bad push")
        size += 1
        need(size <= 100, "too many steps")
    elif t[0] == "pop":
        need(len(t) == 1, "bad pop")
        size = max(0, size - 1)
    else:
        need(len(t) == 2 and t[0] == "bill" and t[1].isdigit() and int(t[1]) <= 100000, "bad bill")

need(AT == len(DATA), "extra lines at the end")
