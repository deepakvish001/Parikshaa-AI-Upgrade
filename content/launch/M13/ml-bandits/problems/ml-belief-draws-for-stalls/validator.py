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


cases = ints(1, 1, 60)[0]
total = 0
for _ in range(cases):
    k, T = ints(2, 1, 440)
    need(k <= 100, "k is at most 100")
    a = ints(k, 1, 50)
    b = ints(k, 1, 50)
    for _ in range(T):
        ints(k, 0, 1)
    n = (sum(a) + sum(b) - k) * T + T * (T - 1) // 2
    total += n
    row = line().split()
    need(len(row) == n and all(0 < float(x) < 1 for x in row), "u has the wrong length or a value outside 0 to 1")
need(total <= 100000, "at most 100000 numbers of u")

need(AT == len(DATA), "extra lines at the end")
