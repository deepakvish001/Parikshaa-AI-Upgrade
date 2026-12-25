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


n, q = ints(2, 1, 2000)
need(n <= 1000, "n")
def item(t):
    need(t[0] in ("L", "P", "M"), "kind")
    if t[0] == "L": need(len(t) == 2 and 1 <= int(t[1]) <= 2000, "letter")
    elif t[0] == "P": need(len(t) == 3 and 1 <= int(t[1]) <= 30000 and t[2] in ("0", "1"), "parcel")
    else: need(len(t) == 2 and 1 <= int(t[1]) <= 1000000000, "money")
for _ in range(n):
    item(line().split())
for _ in range(q):
    t = line().split()
    need(t[0] in ("fee", "back", "put", "total"), "command")
    if t[0] == "total":
        need(len(t) == 1, "total")
        continue
    need(1 <= int(t[1]) <= n, "tray")
    if t[0] == "put": item(t[2:])
    else: need(len(t) == 2, "args")

need(AT == len(DATA), "extra lines at the end")
