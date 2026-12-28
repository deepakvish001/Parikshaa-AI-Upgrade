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
    q, m, b, k = ints(4, 1, 2000)
    need(m <= 50 and k <= 50 and b <= 500, "m and k are at most 50, b at most 500")
    total += q * m
    for _ in range(q):
        row = ints(m, -1, b - 1)
        need(all(not (row[j] == -1 and row[j + 1] != -1) for j in range(m - 1)), "-1 only at the end of a row")
    for _ in range(q):
        row = ints(None, 0, 500)
        need(row[0] == len(row) - 1, "the count of right books")
        need(all(x < b for x in row[1:]) and all(x < y for x, y in zip(row[1:], row[2:])), "right books rise and are below b")
need(total <= 60000, "the sum of q * m is at most 60000")

need(AT == len(DATA), "extra lines at the end")
