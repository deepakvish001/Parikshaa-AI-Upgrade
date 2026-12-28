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
    head = line().split()
    need(len(head) == 4, "a case starts with four numbers")
    n, m, k = (int(v) for v in head[:3])
    need(1 <= n <= 2000 and 1 <= m <= 2000 and 1 <= k <= 10 and 0 <= float(head[3]) <= 10, "a size is out of range")
    total += n * m
    need(total <= 60000, "the sum of n * m is at most 60000")
    for rows, cols, top in ((n, m, 1000), (n, m, 1), (n, k, 10), (m, k, 10)):
        for _ in range(rows):
            row = line().split()
            need(len(row) == cols and all(-top <= float(v) <= top for v in row), "a row has a wrong length or a value out of range")
            need(top != 1 or all(v in ("0", "1") for v in row), "M holds 0 and 1")

need(AT == len(DATA), "extra lines at the end")
