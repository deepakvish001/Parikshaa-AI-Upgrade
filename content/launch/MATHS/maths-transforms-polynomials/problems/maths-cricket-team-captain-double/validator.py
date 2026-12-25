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


n = ints(1, 1, 25000)[0]
total = 0
for _ in range(n):
    row = line().split()
    need(len(row) >= 3, "a player needs d and d+1 numbers")
    d = int(row[0])
    need(d >= 1 and len(row) == d + 2, "the list of a player has the wrong length")
    need(all(0 <= int(v) < 998244353 for v in row[1:]), "a value is out of range")
    total += d
need(total <= 25000, "the sum of d is at most 25000")

need(AT == len(DATA), "extra lines at the end")
