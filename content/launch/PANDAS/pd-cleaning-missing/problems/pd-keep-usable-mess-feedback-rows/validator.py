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


t = ints(1, 1, 100)[0]
total = 0
for _ in range(t):
    n = ints(1, 0, 6000)[0]
    total += n
    for _ in range(n):
        row = line().split(" ")
        need(len(row) == 3, "three parts")
        for x, lo, hi in ((row[0], 1, 999), (row[1], 0, 5)):
            need(x == "-" or (x.isdigit() and str(int(x)) == x and lo <= int(x) <= hi), "a bad number")
        need(row[2] == "-" or (len(row[2]) <= 8 and row[2].isalpha() and row[2].islower()), "a bad comment")
need(total <= 6000, "too many slips")

need(AT == len(DATA), "extra lines at the end")
