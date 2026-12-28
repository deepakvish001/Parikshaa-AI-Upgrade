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


t = ints(1, 1, 40)[0]
total = 0
for _ in range(t):
    n, q = ints(2, 4, 20000)
    need(n >= 8 and q <= 2000, "n from 8, q up to 2000")
    total += n
    days = ints(n, 1, 60000)
    need(len(set(days)) >= 8, "at least 8 different days")
    row = line().split()
    need(len(row) == n and all(0 < float(p) <= 1000 for p in row), "n prices above 0 and up to 1000")
    fresh = ints(q, 1, 60000)
    need(min(days) <= min(fresh) and max(fresh) <= max(days), "new days lie inside the season")
    need(not set(fresh) & set(days), "a new day has no price")
need(total <= 20000, "the sum of n is at most 20000")

need(AT == len(DATA), "extra lines at the end")
