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


n, k, q = ints(3, 1, 40000)
need(k <= 99 and q <= 30000, "k is at most 99 and q at most 30000")


def check(a, b, c):
    need(1 <= a <= b <= k and 1 <= c <= k, "a checkpoint needs 1 <= a <= b <= k and 1 <= c <= k")


for _ in range(n):
    check(*ints(3, 1, k))
drives = 0
for _ in range(q):
    row = [int(x) for x in line().split()]
    need(row[0] in (1, 2), "an event is of type 1 or 2")
    if row[0] == 1:
        need(len(row) == 5 and 1 <= row[1] <= n, "a change has five numbers")
        check(*row[2:])
    else:
        drives += 1
        need(len(row) == 4, "a drive has four numbers")
        need(1 <= row[1] <= row[2] <= n and 1 <= row[3] <= k, "a drive needs l <= r and a real pass")
need(drives > 0, "there is at least one drive")

need(AT == len(DATA), "extra lines at the end")
