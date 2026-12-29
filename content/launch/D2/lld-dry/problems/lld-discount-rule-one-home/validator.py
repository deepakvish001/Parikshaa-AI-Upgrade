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


q = ints(1, 1, 1000)[0]
size = {"bulk": 2, "flat": 1, "add": 3, "cart": 0, "checkout": 0, "paid": 1, "refund": 2}
asked = 0


def num(x, hi):
    need(x.isdigit() and 1 <= int(x) <= hi, "a number out of range")


for _ in range(q):
    what, *a = line().split(" ")
    need(what in size and len(a) == size[what], "a command and its words")
    if what in ("add", "refund"):
        name = a[0] if what == "add" else a[1]
        need(1 <= len(name) <= 10 and name.isalpha() and name.islower() and name.isascii(), "an item")
    if what == "add":
        num(a[1], 10000)
        num(a[2], 100)
    elif what in ("bulk", "flat"):
        num(a[0], 1000000)
        if what == "bulk":
            num(a[1], 100)
    elif what in ("paid", "refund"):
        num(a[0], 1000)
    asked += what in ("cart", "checkout", "paid", "refund")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
