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


n = ints(1, 1, 18000)[0]
for _ in range(n):
    row = line().split()
    need(len(row) == 4, "a peg has four numbers")
    need(all(-1000 <= int(x) <= 1000 for x in row[:3]), "p, q and r are whole numbers of size at most 1000")
    need(0.5 <= float(row[3]) <= 50 and len(row[3].partition(".")[2]) <= 1, "R is from 0.5 to 50 with at most 1 decimal")

need(AT == len(DATA), "extra lines at the end")
