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


t = ints(1, 1, 100)[0]
total = 0
for _ in range(t):
    n, k = ints(2, 1, 20000)
    need(k <= 12, "k too large")
    total += n
    for _ in range(n):
        p = line().split()
        need(len(p) == 2 and p[0].isalpha() and p[0].islower() and len(p[0]) <= 8, "bad user")
        d = p[1]
        need(len(d) == 10 and "2023-01-01" <= d <= "2026-12-31" and d[4] == "-" and d[7] == "-", "bad date")
        import datetime
        datetime.date.fromisoformat(d)
need(total <= 20000, "too many orders")

need(AT == len(DATA), "extra lines at the end")
