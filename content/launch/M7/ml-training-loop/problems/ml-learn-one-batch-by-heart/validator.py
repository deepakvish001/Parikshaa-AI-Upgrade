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
    head = line().split()
    need(len(head) == 5, "five numbers in the first line of a case")
    n, d, most = int(head[0]), int(head[1]), int(head[4])
    need(1 <= n <= 32 and 1 <= d <= 8 and 0 <= most <= 2000, "n, d and most in range")
    need(0 < float(head[2]) <= 10 and 0 < float(head[3]) <= 100, "rate and bar in range")
    total += most
    for _ in range(n):
        row = [float(v) for v in line().split()]
        need(len(row) == d + 1 and all(-10 <= v <= 10 for v in row[:d]) and -100 <= row[d] <= 100, "a row of x and its y in range")
need(total <= 20000, "the sum of most is at most 20000")

need(AT == len(DATA), "extra lines at the end")
