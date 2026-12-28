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
    h, w, k, ignore = ints(4, -1, 1000)
    need(h >= 1 and w >= 1, "the map has at least one pixel")
    need(1 <= k <= 20, "K is 1 to 20")
    need(ignore == -1 or k <= ignore <= 255, "ignore is -1 or from K to 255")
    total += h * w
    for _ in range(h):
        row = ints(w, -1, 255)
        need(all(x == ignore or 0 <= x < k for x in row), "a true label is a class or ignore")
    for _ in range(h):
        ints(w, 0, k - 1)
need(total <= 180000, "the sum of H * W is at most 180000")

need(AT == len(DATA), "extra lines at the end")
