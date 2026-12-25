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


n, m = ints(2, 1, 1000)
total = 0
for _ in range(n):
    row = ints(None, 1, 1000)
    need(len(row) >= 2 and len(row) == row[0] + 1, "row length does not match t")
    need(all(x <= m for x in row[1:]), "tailor out of range")
    need(len(set(row[1:])) == row[0], "repeated tailor")
    total += row[0]
need(total <= 5000, "too many pairs")

need(AT == len(DATA), "extra lines at the end")
