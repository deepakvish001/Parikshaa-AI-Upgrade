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


t = ints(1, 1, 200)[0]
total = 0
for _ in range(t):
    n, usual = ints(2, 0, 10000)
    need(1 <= usual <= 100, "usual is out of range")
    total += n
    for _ in range(n):
        row = line().split(" ")
        need(len(row) == 2, "two boxes")
        for x, top in zip(row, (9, 100)):
            need(x == "-" or (x.isdigit() and str(int(x)) == x and int(x) <= top), "a bad box")
need(total <= 10000, "too many rows")

need(AT == len(DATA), "extra lines at the end")
