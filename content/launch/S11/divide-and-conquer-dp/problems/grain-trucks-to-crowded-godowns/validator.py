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


n, m = ints(2, 1, 3000)
need(m <= 20, "too many godowns")
last = 0
for _ in range(n):
    x, w = ints(2, 0, 10**6)
    need(x >= last and 1 <= w <= 1000, "bad farm")
    last = x
last = 0
for _ in range(m):
    g, c = ints(2, 0, 3 * 10**6)
    need(last <= g <= 10**6, "bad godown")
    last = g

need(AT == len(DATA), "extra lines at the end")
