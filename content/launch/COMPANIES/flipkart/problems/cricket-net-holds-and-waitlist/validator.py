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


c, h, q = ints(3, 1, 10**9)
need(c <= 10**5, "c is too large")
need(q <= 30000, "q is too large")
shape = {"BOOK": 3, "PAY": 2, "CANCEL": 2, "STATUS": 2, "REPORT": 1}
last = 1
for _ in range(q):
    w = line().split()
    need(len(w) > 0 and w[0] in shape, "unknown command")
    need(len(w) == shape[w[0]] + 1 and all(x.isdigit() for x in w[1:]), "wrong values")
    t = int(w[1])
    need(last <= t <= 10**9, "times must not go down")
    last = t
    if len(w) > 2:
        need(1 <= int(w[2]) <= 10**5, "id out of range")
    if len(w) > 3:
        need(1 <= int(w[3]) <= 3, "priority out of range")

need(AT == len(DATA), "extra lines at the end")
