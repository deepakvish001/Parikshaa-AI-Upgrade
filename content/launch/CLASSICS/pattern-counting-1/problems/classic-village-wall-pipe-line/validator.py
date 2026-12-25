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


m = ints(1, 1, 50000)[0]
total, blocks = None, 0
for _ in range(m):
    parts = line().split()
    k = int(parts[0])
    need(k >= 1 and len(parts) == k + 1, "bad row")
    widths = [int(x) for x in parts[1:]]
    need(min(widths) >= 1, "width")
    if total is None:
        total = sum(widths)
    need(sum(widths) == total and total <= 10**9, "row totals differ")
    blocks += k
need(blocks <= 50000, "too many blocks")

need(AT == len(DATA), "extra lines at the end")
