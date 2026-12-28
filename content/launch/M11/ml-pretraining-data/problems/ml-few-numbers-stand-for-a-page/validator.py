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


P = 2147483647
t = ints(1, 1, 40)[0]
pages = total = 0
for _ in range(t):
    n, bands, rows = ints(3, 1, 256)
    need(bands * rows <= 256, "bands * rows is at most 256")
    ints(bands * rows, 1, P - 1)
    ints(bands * rows, 0, P - 1)
    pages += n
    for _ in range(n):
        page = [int(x) for x in line().split()]
        need(len(page) >= 2 and page[0] == len(page) - 1, "a page is its length and its pieces")
        need(all(0 <= x < P for x in page[1:]), "a piece is from 0 to P - 1")
        total += page[0]
need(pages <= 200, "at most 200 pages")
need(total <= 150000, "at most 150000 pieces")

need(AT == len(DATA), "extra lines at the end")
