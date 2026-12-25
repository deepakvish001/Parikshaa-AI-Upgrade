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


n, q, C = ints(3, 1)
need(n <= 50000 and q <= 30000 and C <= 10, "sizes")
ints(n, 1, C)
asked = False
for i in range(q):
    t, a, b = ints(3, 1, 50000)
    need(t <= 3 and a <= n, "bad query")
    if t == 1:
        need(b <= C, "weight above C")
    elif t == 2:
        need(a <= b <= n, "bad range")
        asked = True
    else:
        need(b <= n, "bad box number")
        asked = True
need(asked, "no question")

need(AT == len(DATA), "extra lines at the end")
