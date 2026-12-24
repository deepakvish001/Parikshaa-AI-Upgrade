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


n, m, s, t = ints(4, 0, 30000)
need(1 <= n and 1 <= s <= n and 1 <= t <= n and m <= 10000, "bad first line")
total = 0
for _ in range(m):
    p, q = ints(2, 1, n)
    total += p + q
    for count in (p, q):
        row = ints(count, 1, n)
        need(len(set(row)) == count, "an island repeats in a list")
need(total <= 60000, "the lists are too long")

need(AT == len(DATA), "extra lines at the end")
