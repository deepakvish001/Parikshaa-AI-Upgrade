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
size = {"put": 2, "new": 0, "trim": 1, "mask": 1, "count": 0, "flip": 0, "read": 1, "counts": 0, "fetches": 0}
marks = "abcdefghijklmnopqrstuvwxyz0123456789_-"
high = asked = 0
for _ in range(q):
    name, *a = line().split(" ")
    need(name in size and len(a) == size[name], "a command and its words")
    if name in ("put", "read"):
        need(1 <= len(a[0]) <= 10 and all("a" <= c <= "z" for c in a[0]), "a key of a-z")
    if name == "put":
        need(1 <= len(a[1]) <= 30 and all(c in marks for c in a[1]), "a text")
    if name in ("trim", "mask"):
        need(a[0].isdigit() and (name == "mask" or int(a[0]) >= 1) and int(a[0]) <= 30, "a number of characters")
    if name == "new":
        high = 0
    high += name in ("trim", "mask", "count", "flip")
    need(high <= 20, "too many wrappers")
    asked += name in ("read", "counts", "fetches")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
