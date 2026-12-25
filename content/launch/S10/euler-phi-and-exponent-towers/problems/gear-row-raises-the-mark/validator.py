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


m, n, q = ints(3, 1, 4 * 10**7)
need(n <= 25000 and q <= 25000, "n and q are at most 25000")
ints(n, 0, 10**9)
for j in range(q):
    row = [int(v) for v in line().split()]
    need(len(row) in (3, 4), "a job has 3 or 4 numbers")
    if row[0] == 1:
        need(len(row) == 3 and 1 <= row[1] <= n and 0 <= row[2] <= 10**9, "bad change job")
    else:
        need(row[0] == 2 and len(row) == 4 and 1 <= row[1] <= row[2] <= n and 0 <= row[3] < m, "bad run job")

need(AT == len(DATA), "extra lines at the end")
