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


t = ints(1, 1, 60)[0]
cells = 0
for _ in range(t):
    row = line().split()
    need(len(row) == 7 and row[3] in ("linear", "gauss"), "n P cut kernel sigma floor keep")
    n, P, cut, keep = int(row[0]), int(row[1]), int(row[2]), int(row[6])
    need(1 <= n <= 1500 and 1 <= P <= 2000 and 1 <= cut <= 9 and 1 <= keep <= 200, "sizes in range")
    need(0.05 <= float(row[4]) <= 2 and 0.001 <= float(row[5]) <= 1, "sigma and floor in range")
    cells += n * P
    for _ in range(n):
        row = line().split()
        need(len(row) == 3 and 0 <= int(row[0]) <= 20 and 0 < float(row[1]) <= 1, "class and confidence")
        need(len(row[2]) == P and row[2].isdigit() and row[2].isascii(), "P digits")
need(cells <= 870000, "the sum of n P is at most 870000")

need(AT == len(DATA), "extra lines at the end")
