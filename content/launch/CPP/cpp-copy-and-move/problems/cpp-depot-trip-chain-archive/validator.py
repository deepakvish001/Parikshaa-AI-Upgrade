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


k, q = ints(2, 1, 2000)
need(k <= 8, "k")
archived = 0
for _ in range(q):
    row = list(map(int, line().split()))
    op = row[0]
    need(1 <= op <= 7, "op")
    need(len(row) == (3 if op in (1, 3, 4, 7) else 2), "length")
    need(1 <= row[1] <= k, "board")
    if op == 1:
        need(1 <= row[2] <= 10 ** 9, "stop")
    if op in (3, 4):
        need(1 <= row[2] <= k, "board")
    if op == 7:
        need(0 <= row[2] < archived, "index")
    if op in (5, 6):
        archived += 1

need(AT == len(DATA), "extra lines at the end")
