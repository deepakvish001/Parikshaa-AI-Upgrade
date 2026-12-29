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


q, extra = ints(2, 0, 600)
need(1 <= q and extra <= 100, "the first line")
size = {"time": 1, "open": 6, "bid": 3, "auto": 3, "stop": 2, "next": 1, "price": 1, "leader": 1, "ends": 1, "close": 0}
clock = 0
asked = 0
def number(x, lo, hi):
    need(x.isdigit() and lo <= int(x) <= hi, "a number out of range")
    return int(x)
for _ in range(q):
    name, *a = line().split(" ")
    need(name in size and len(a) == size[name], "a command and its parts")
    asked += name != "time"
    if name == "time":
        later = number(a[0], 0, 100000)
        need(later >= clock, "the clock goes back")
        clock = later
        continue
    words = a[:1] if name in ("open", "next", "price", "leader", "ends") else a[:2]
    for x in words:
        need(1 <= len(x) <= 12 and x.isascii() and x.isalpha() and x.islower(), "a name")
    if name == "open":
        number(a[1], 1, 10000)
        number(a[2], 1, 10000)
        number(a[3], 1, 1000)
        need(a[4] in ("flat", "percent"), "a step rule")
        number(a[5], 1, 100)
    elif name in ("bid", "auto"):
        number(a[2], 1, 10000)
need(asked > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
