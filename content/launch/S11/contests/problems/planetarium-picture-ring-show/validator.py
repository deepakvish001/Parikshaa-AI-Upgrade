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


n, q = ints(2, 1, 10**5)
need(q <= 60000, "too many commands")
asked = 0
for _ in range(q):
    t, a, b = ints(3, 0, 10**9)
    need(1 <= t <= 5, "bad command")
    if t == 1:
        need(b == 0, "unused value")
    elif t == 2:
        need(a == 0 and b == 0, "unused value")
    elif t == 3:
        need(1 <= a <= n and 1 <= b <= n, "bad place")
    else:
        need(1 <= a <= n and b == 0, "bad question")
        asked += 1
need(asked >= 1, "no question")

need(AT == len(DATA), "extra lines at the end")
