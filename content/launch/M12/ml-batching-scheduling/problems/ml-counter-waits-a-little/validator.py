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
total = 0
for _ in range(t):
    n, b, w, a, c = ints(5, 0, 10**9)
    need(1 <= n <= 40000 and 1 <= b <= 40000, "n and b are from 1 to 40000")
    need(1 <= a <= 10**6 and c <= 10**4, "a is from 1 to 1000000, c at most 10000")
    total += n
    row = ints(n, 0, 10**9)
    need(all(x <= y for x, y in zip(row, row[1:])), "arrivals never fall")
need(total <= 40000, "the sum of n is at most 40000")

need(AT == len(DATA), "extra lines at the end")
