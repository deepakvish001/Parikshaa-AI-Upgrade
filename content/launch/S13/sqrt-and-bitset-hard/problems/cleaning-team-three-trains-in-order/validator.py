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


k, T, q = ints(3, 1, 66000)
need(T <= 50000 and q <= 20000, "T is at most 50000 and q at most 20000")
total = 0
for _ in range(k):
    row = ints(None, 1, 66000)
    need(len(row) == row[0] + 1, "a line has as many minutes as it says")
    total += row[0]
    need(row[-1] <= T, "a minute is at most T")
    need(all(row[i] < row[i + 1] for i in range(1, row[0])), "the minutes increase")
need(total <= 66000, "at most 66000 trains in all")
for _ in range(q):
    a, b, c, w, v = ints(5, 0, 66000)
    need(1 <= min(a, b, c) and max(a, b, c) <= k, "a line is from 1 to k")
    need(max(w, v) <= 240, "a wait is at most 240")

need(AT == len(DATA), "extra lines at the end")
