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


n, q = ints(2, 1, 40000)
need(3 <= n <= 3000, "n is 3 to 3000")
wishes = 0
for now in range(1, q + 1):
    row = [int(x) for x in line().split()]
    need(len(row) >= 3 and row[0] in (1, 2), "a line is a card or a wish")
    if row[0] == 1:
        need(len(row) == 5 and now <= row[1] <= 10**6, "a card has a last minute from now to 10^6 and three signals")
    else:
        need(1 <= row[1] <= 9 and len(row) == 2 + row[1], "a wish has 1 to 9 signals")
        wishes += 1
    need(all(1 <= s <= n for s in row[2:]), "signals are from 1 to n")
    need(len(set(row[2:])) == len(row) - 2, "the signals of a line are different")
need(wishes > 0, "at least one wish")

need(AT == len(DATA), "extra lines at the end")
