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
st = sd = 0
for _ in range(t):
    row = line().split()
    need(len(row) == 5 and row[4] in ("area", "grid"), "T D classes L mode")
    a, b, c, l = (int(v) for v in row[:4])
    need(0 <= a <= 8000 and 0 <= b <= 8000 and 1 <= c <= 10 and 1 <= l <= 10, "a size is out of range")
    st += a
    sd += b
    row = line().split()
    need(len(row) == l and all(0.05 <= float(v) <= 0.95 for v in row), "L lines from 0.05 to 0.95")
    for _ in range(a):
        v = ints(7, 0, 2000)
        need(v[0] < 1000 and v[1] < c and v[2] <= 1 and v[3] < v[5] and v[4] < v[6], "a true vehicle is out of range")
    for _ in range(b):
        row = line().split()
        need(len(row) == 7 and 0 <= float(row[6]) <= 1, "seven values a found box")
        v = [int(x) for x in row[:6]]
        need(0 <= v[0] < 1000 and 0 <= v[1] < c and 0 <= v[2] < v[4] <= 2000 and 0 <= v[3] < v[5] <= 2000, "a found box is out of range")
need(st <= 8000 and sd <= 8000, "the sums of T and D are at most 8000")

need(AT == len(DATA), "extra lines at the end")
