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


n, m, q = ints(3, 1, 30000)
need(n <= 1000 and q <= 20000, "sizes")
ints(n, 1, 10**9)
ints(m, 1, 10**9)
asks = 0
for _ in range(q):
    parts = [int(x) for x in line().split()]
    if parts[0] == 1:
        need(len(parts) == 3 and 1 <= parts[1] <= m and 1 <= parts[2] <= 10**9, "bad change")
    else:
        need(parts[0] == 2 and len(parts) == 2 and 1 <= parts[1] <= 10**14, "bad question")
        asks += 1
need(1 <= asks <= 2000, "number of questions")

need(AT == len(DATA), "extra lines at the end")
