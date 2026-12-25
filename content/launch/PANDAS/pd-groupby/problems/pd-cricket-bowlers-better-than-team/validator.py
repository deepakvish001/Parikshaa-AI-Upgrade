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


(t,) = ints(1, 1, 100)
total = 0
for _ in range(t):
    n, B, k = ints(3, 1, 100000)
    need(n <= 3000 and k <= 3000, "n or k is too large")
    total += n
    for _ in range(n):
        p = line().split()
        need(len(p) == 5, "a row needs five values")
        need(p[0].isdigit() and 1 <= int(p[0]) <= 1000, "bad match")
        need(p[1].isalpha() and p[2].isalpha(), "bad name")
        need(p[3].isdigit() and 1 <= int(p[3]) <= 24, "bad balls")
        need(p[4].isdigit() and int(p[4]) <= 100, "bad runs")
need(total <= 12000, "too many rows")

need(AT == len(DATA), "extra lines at the end")
