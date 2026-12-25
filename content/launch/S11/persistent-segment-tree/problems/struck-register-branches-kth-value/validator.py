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


q = ints(1, 1, 30000)[0]
size = [0]
for _ in range(q):
    row = [int(s) for s in line().split()]
    need(len(row) >= 3 and row[0] in (1, 2, 3), "bad order")
    need(len(row) == (5 if row[0] == 3 else 3), "wrong count of numbers")
    need(0 <= row[1] < len(size), "v does not exist")
    n = size[row[1]]
    if row[0] == 1:
        need(1 <= row[2] <= 10**9, "bad number")
        size.append(n + 1)
    elif row[0] == 2:
        need(0 <= row[2] <= n, "s is too large")
        size.append(n - row[2])
    else:
        i, j, k = row[2:]
        need(1 <= i <= j <= n and 1 <= k <= j - i + 1, "bad question")

need(AT == len(DATA), "extra lines at the end")
