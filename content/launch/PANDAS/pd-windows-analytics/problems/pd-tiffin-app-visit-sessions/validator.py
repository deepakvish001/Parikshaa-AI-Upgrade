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


t = ints(1, 1, 100)[0]
total = 0
for _ in range(t):
    n, gap = ints(2, 0, 1000000)
    need(1 <= n <= 20000, "bad n")
    total += n
    for _ in range(n):
        p = line().split()
        need(len(p) == 3 and p[0].isalpha() and p[0].islower() and len(p[0]) <= 8, "bad user")
        need(0 <= int(p[1]) <= 1000000 and p[2] in ("view", "cart", "pay"), "bad event")
need(total <= 20000, "too many events")

need(AT == len(DATA), "extra lines at the end")
