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


t = ints(1, 1, 50)[0]
table = numbers = 0
for _ in range(t):
    n, m, d, p = ints(4, 1, 800)
    need(d <= 64 and p <= 8, "d is at most 64 and p at most 8")
    table += n * m
    numbers += (n + m) * (d + p)
    for count, wide in ((n, d), (m, d), (m, p), (n, 0), (n, p)):
        for _ in range(count):
            row = line().split()
            if wide == 0:
                need(len(row) == 1 and len(row[0]) == m and set(row[0]) <= set("01"), "a word of m characters 0 or 1")
            else:
                need(len(row) == wide and all(abs(float(x)) <= 10 for x in row), "a row has the wrong length or a number too large")
need(table <= 500000, "the sum of n times m is at most 500000")
need(numbers <= 40000, "too many numbers")

need(AT == len(DATA), "extra lines at the end")
