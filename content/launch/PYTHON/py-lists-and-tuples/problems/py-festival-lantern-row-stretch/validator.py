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


n, q = ints(2, 0)
need(n <= 200 and 1 <= q <= 100, "n or q is out of range")
row = line().split()
need(len(row) == n and all(x.isdigit() and 1 <= int(x) <= 1000 for x in row), "bad row")
length = n
for _ in range(q):
    w = line().split()
    need(len(w) >= 3 and all(x.isdigit() for x in w), "bad change")
    a = [int(x) for x in w]
    start, end, k = a[:3]
    need(k <= 50 and len(a) == k + 3, "bad k")
    need(all(1 <= x <= 1000 for x in a[3:]), "bad code")
    need(1 <= start <= length + 1 and start - 1 <= end <= length, "bad stretch")
    length += k - (end - start + 1)

need(AT == len(DATA), "extra lines at the end")
