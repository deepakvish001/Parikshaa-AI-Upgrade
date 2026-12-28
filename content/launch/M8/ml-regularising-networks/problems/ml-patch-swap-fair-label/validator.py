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


t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    n, height, width, classes = ints(4, 1, 200)
    need(height <= 64 and width <= 64 and 2 <= classes <= 10, "sizes are in range")
    total += n * height * width
    row = line().split()
    need(len(row) == 2 and row[0] in ("swap", "cover") and row[1].isdigit() and int(row[1]) <= 255, "mode and fill")
    for _ in range(n):
        ints(height * width, 0, 255)
    ints(n, 0, classes - 1)
    ints(n, 0, n - 1)
    for _ in range(n):
        r, c, h, w = ints(4, 0, 128)
        need(r < height and c < width, "the centre is in the photo")
need(total <= 60000, "at most 60000 pixels in all")

need(AT == len(DATA), "extra lines at the end")
