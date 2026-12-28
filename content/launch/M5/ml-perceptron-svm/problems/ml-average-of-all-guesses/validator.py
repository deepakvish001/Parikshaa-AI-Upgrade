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
shown = total = 0
for _ in range(t):
    n, d, passes = ints(3, 1, 5000)
    need(d <= 1000 and passes <= 1000, "d and passes are at most 1000")
    shown += n * passes
    total += n * d
    for _ in range(n):
        row = ints(d + 1, -100, 100)
        need(row[-1] in (1, -1), "a label is 1 or -1")
need(shown <= 60000 and total <= 100000, "the sums are in range")

need(AT == len(DATA), "extra lines at the end")
