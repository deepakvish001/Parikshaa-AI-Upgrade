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
total = 0
for _ in range(t):
    row = line().split()
    need(len(row) == 7, "seven numbers in the first line of a case")
    n, d, rounds = int(row[0]), int(row[1]), int(row[2])
    need(1 <= n <= 300 and 1 <= d <= 300 and 1 <= rounds <= 1500, "sizes in range")
    need(0 < float(row[3]) <= 10 and all(0 <= float(x) <= 100 for x in row[4:]), "step and penalties in range")
    total += n * d
    need(total <= 60000, "the sum of n times d is at most 60000")
    ints(d, 0, d - 1)
    row = line().split()
    need(len(row) == n and all(abs(float(x)) <= 100 for x in row), "n targets up to 100")
    for _ in range(n):
        row = line().split()
        need(len(row) == d and all(abs(float(x)) <= 10 for x in row), "d readings up to 10")

need(AT == len(DATA), "extra lines at the end")
