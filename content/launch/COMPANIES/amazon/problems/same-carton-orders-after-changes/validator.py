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


n = ints(1, 1, 40000)[0]
total = 0
for _ in range(n):
    row = [int(x) for x in line().split()]
    need(len(row) >= 3 and row[0] >= 1 and len(row) == 2 * row[0] + 1, "a row is s and then s pairs")
    total += row[0]
    for j in range(row[0]):
        need(1 <= row[2 * j + 1] <= 10**9, "item out of range")
        need(-1000 <= row[2 * j + 2] <= 1000 and row[2 * j + 2] != 0, "qty out of range")
need(total <= 40000, "too many lines")

need(AT == len(DATA), "extra lines at the end")
