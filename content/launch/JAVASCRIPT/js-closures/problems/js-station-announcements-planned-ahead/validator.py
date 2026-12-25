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


n, c = ints(2, 0)
need(1 <= n <= 500 and c <= 1000, "n or c out of range")
for _ in range(n):
    ident, start, repeats, gap, platform = ints(5, 0)
    need(1 <= ident <= 99999 and start <= 1440 and 1 <= repeats <= 20 and 1 <= gap <= 60 and 1 <= platform <= 20, "bad train")
for _ in range(c):
    minute, i, platform = ints(3, 0)
    need(minute <= 1440 and 1 <= i <= n and 1 <= platform <= 20, "bad change")

need(AT == len(DATA), "extra lines at the end")
