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


n = ints(1, 1, 30000)[0]
ox, oy, sx, sy = ints(4, -(10**9), 10**9)
need(abs(ox) <= 5 * 10**8 and abs(oy) <= 5 * 10**8, "lamp out of range")
need((sx, sy) != (0, 0), "no start direction")
for _ in range(n):
    p = ints(2, -5 * 10**8, 5 * 10**8)
    need(p != [ox, oy] and p != (ox, oy), "a fielder at the lamp")

need(AT == len(DATA), "extra lines at the end")
