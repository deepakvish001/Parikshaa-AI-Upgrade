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


b, q, limit = ints(3, 1, 2000)
need(b <= 500 and limit <= 10, "b or limit too large")
ints(b, 0, 100)
ints(b, 0, 1)
for i in range(q):
    a = [int(x) for x in line().split()]
    need(len(a) >= 2 and a[0] in (1, 2) and 0 <= a[1] <= 12 and len(a) == 2 + a[1], "bad request")
    need(all(1 <= x <= 1000 for x in a[2:]), "bad book")

need(AT == len(DATA), "extra lines at the end")
