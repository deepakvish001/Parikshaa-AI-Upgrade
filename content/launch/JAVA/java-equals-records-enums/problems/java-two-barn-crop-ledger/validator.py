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


q, = ints(1, 1)
need(q <= 60000, "q is too large")
names = ["WHEAT", "RICE", "BAJRA", "MAIZE", "GRAM", "MUSTARD"]
reads = 0
for _ in range(q):
    p = line().split()
    need(p and p[0] in ("add", "take", "clear", "pour", "list"), "unknown command")
    size = {"add": 4, "take": 4, "clear": 3, "pour": 3, "list": 2}[p[0]]
    need(len(p) == size and p[1] in ("1", "2"), "bad command")
    if size == 4:
        need(p[2] in names and p[3].isdigit() and 1 <= int(p[3]) <= 10**9, "bad crop or amount")
    if p[0] == "clear":
        need(p[2] in names, "bad crop")
    if p[0] == "pour":
        need(p[2] in ("1", "2") and p[2] != p[1], "bad pour")
    reads += p[0] in ("take", "list")
need(reads >= 1, "nothing is read")

need(AT == len(DATA), "extra lines at the end")
