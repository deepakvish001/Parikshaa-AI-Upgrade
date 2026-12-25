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


t, = ints(1, 1, 150)
tn = tm = 0
for _ in range(t):
    n, m = ints(2, 0, 1000)
    need(n >= 1, "no loan")
    tn += n
    tm += m
    seen = set()
    for _ in range(n):
        loan, book, days, fee = ints(4, 0, 1000000)
        need(loan >= 1 and book >= 1 and days <= 1000 and fee <= 100000, "loan out of range")
        need(loan not in seen, "loan repeats")
        seen.add(loan)
    codes = set()
    for _ in range(m):
        code, days, fee = ints(3, 0, 1000000)
        need(code >= 1 and days <= 1000 and 1 <= fee <= 100, "rule out of range")
        need(code not in codes, "code repeats")
        codes.add(code)
need(tn <= 5000 and tm <= 5000, "too many rows")

need(AT == len(DATA), "extra lines at the end")
