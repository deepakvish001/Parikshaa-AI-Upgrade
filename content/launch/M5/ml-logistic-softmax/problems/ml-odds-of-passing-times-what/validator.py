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
total = people = 0
for _ in range(t):
    n, d = ints(2, 1, 5000)
    need(d <= 40, "at most 40 features")
    total += n * d
    people += n
    w = [float(x) for x in line().split(" ")]
    need(len(w) == d and all(-3 <= x <= 3 for x in w), "d weights from -3 to 3")
    p = [float(x) for x in line().split(" ")]
    need(len(p) == n and all(0 <= x <= 1 for x in p), "n chances from 0 to 1")
    for _ in range(n):
        row = [float(x) for x in line().split(" ")]
        need(len(row) == d and all(-40 <= x <= 40 for x in row), "d changes from -40 to 40")
        need(abs(sum(x * y for x, y in zip(w, row))) <= 12.000001, "the sum moves by at most 12")
need(total <= 60000, "the sum of n * d is at most 60000")
need(people <= 20000, "the sum of n is at most 20000")

need(AT == len(DATA), "extra lines at the end")
