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


n, t = ints(2, 1)
need(n <= 8 and t <= 12, "n or t is too large")
ints(n, 1, 10**6)
ints(n, 0, 20)
for _ in range(t):
    a = list(map(int, line().split()))
    need(a and 0 <= a[0] <= 8 and len(a) == a[0] + 1, "bad line")
    need(all(0 <= s < n for s in a[1:]), "no such shop")

need(AT == len(DATA), "extra lines at the end")
