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
    head = line().split()
    need(len(head) == 7 and head[0] in ("up", "down") and all(v.isdigit() for v in head[1:]), "up or down and six numbers")
    N, C, H, W, rh, rw = (int(v) for v in head[1:])
    need(min(N, C, H, W, rh, rw) >= 1 and max(rh, rw) <= 16, "sizes and factors")
    total += N * C * rh * rw * H * W
    need(total <= 90000, "at most 90000 numbers")
    lines, wide = (N * C * rh * rw * H, W) if head[0] == "up" else (N * C * H * rh, W * rw)
    for _ in range(lines):
        ints(wide, -999, 999)

need(AT == len(DATA), "extra lines at the end")
