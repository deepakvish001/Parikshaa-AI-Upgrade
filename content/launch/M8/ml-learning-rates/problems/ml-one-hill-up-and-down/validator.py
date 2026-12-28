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
total_q = 0
for _ in range(t):
    row = line().split()
    need(len(row) == 5, "five numbers")
    top, total, peak, sd, ed = float(row[0]), int(row[1]), int(row[2]), float(row[3]), float(row[4])
    need(0.01 <= top <= 10000 and 3 <= total <= 10**9 and 1 <= peak <= total - 2, "top, total, peak")
    need(1 <= sd <= 100 and 1 <= ed <= 10000, "divisors")
    row = line().split()
    need(len(row) == 3 and 0 <= float(row[1]) <= float(row[0]) < 1, "momenta")
    q = int(row[2])
    need(q >= 1, "q is at least 1")
    total_q += q
    ints(q, 0, total - 1)
need(total_q <= 30000, "the sum of q is at most 30000")

need(AT == len(DATA), "extra lines at the end")
