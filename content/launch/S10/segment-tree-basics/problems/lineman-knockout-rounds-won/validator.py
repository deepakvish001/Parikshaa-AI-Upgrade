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


n, q = ints(2, 1, 20000)
need(n <= 16384 and n & (n - 1) == 0, "n must be a power of 2")
ints(n, 0, 10**9)
asked = 0
for _ in range(q):
    t, p, x = ints(3, 0, 10**9)
    need(t in (1, 2), "type")
    need(1 <= p <= n, "p")
    if t == 2:
        need(x == 0, "third number of type 2 is 0")
        asked += 1
need(asked > 0, "no question")

need(AT == len(DATA), "extra lines at the end")
