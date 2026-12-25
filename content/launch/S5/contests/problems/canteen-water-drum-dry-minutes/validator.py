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


C, T, n = line_values = ints(3, 0, 10**12)
need(1 <= C <= 10**9, "C is from 1 to 1000000000")
need(T >= 1, "T is at least 1")
need(n <= 3 * 10**4, "n is at most 30000")
for i in range(n):
    a, b = ints(2, 0, 10**12)
    need(a <= T, "a visit is within the day")
    need(1 <= b <= 10**9, "a pour is from 1 to 1000000000 litres")

need(AT == len(DATA), "extra lines at the end")
