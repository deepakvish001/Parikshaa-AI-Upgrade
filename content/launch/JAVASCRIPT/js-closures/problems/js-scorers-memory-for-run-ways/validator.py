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


for _ in range(2):
    row = [int(x) for x in line().split()]
    need(len(row) >= 2 and 1 <= row[0] <= 7 and len(row) == row[0] + 1, "a shot list is wrong")
    need(all(0 <= s <= 6 for s in row[1:]) and len(set(row[1:])) == row[0], "shots must be different, 0 to 6")
q, = ints(1, 1)
need(q <= 2000, "q is too large")
for _ in range(q):
    who, balls, runs = ints(3, 0)
    need(1 <= who <= 2 and balls <= 60 and runs <= 360, "a question is out of range")

need(AT == len(DATA), "extra lines at the end")
