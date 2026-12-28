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


t = ints(1, 1, 30)[0]
for _ in range(t):
    H, W, D, d = ints(4, 1, 64)
    mh, mw, sh, sw = ints(4, 0, 8)
    need(D <= 8 and d <= 8 and mh >= 1 and mw >= 1 and sh < mh and sw < mw, "sizes")
    need(H % mh == 0 and W % mw == 0, "windows must fit")
    for rows, cols in ((H * W, D), (3 * D, d), (2 * mh - 1, 2 * mw - 1)):
        for _ in range(rows):
            row = [float(v) for v in line().split()]
            need(len(row) == cols and all(-50 <= v <= 50 for v in row), "numbers from -50 to 50")

need(AT == len(DATA), "extra lines at the end")
