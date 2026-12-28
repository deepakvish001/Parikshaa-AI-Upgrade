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
    n, w, blow, gap, p, gain = ints(6, 1, 50000)
    need(n >= 2 and w + p <= n, "w + p is at most n")
    need(2 <= blow <= 100 and gap <= 100 and gain <= 50, "a mark is out of its limits")
    total += n
    for _ in range(2):
        need(0 not in ints(n, -1, 100000), "a loss is -1 or at least 1")
need(total <= 50000, "the sum of n is at most 50000")

need(AT == len(DATA), "extra lines at the end")
