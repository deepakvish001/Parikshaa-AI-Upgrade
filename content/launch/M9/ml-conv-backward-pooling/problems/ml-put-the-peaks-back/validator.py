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
total = canvas = 0
for _ in range(t):
    C, H, W, k, s, H2, W2 = ints(7, 1, 40000)
    need(k <= min(H, W, 32) and s <= 32, "k and s are at most 32 and the window fits")
    total += C * H * W
    canvas += C * H2 * W2
    need(total <= 40000 and canvas <= 40000, "photos and canvases hold at most 40000 numbers each")
    for _ in range(C * H):
        ints(W, -999, 999)
    for _ in range(C * ((H - k) // s + 1)):
        ints((W - k) // s + 1, -999, 999)
    for _ in range(C * H2):
        ints(W2, -999, 999)

need(AT == len(DATA), "extra lines at the end")
