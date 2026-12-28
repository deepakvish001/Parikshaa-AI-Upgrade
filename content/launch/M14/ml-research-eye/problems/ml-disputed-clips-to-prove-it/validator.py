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


t = ints(1, 1, 40)[0]
total = 0
for _ in range(t):
    row = line().split()
    need(len(row) == 5, "five values a case")
    p, q, want, cap = float(row[0]), float(row[1]), float(row[3]), int(row[4])
    need(0 <= q < p and p + q <= 1 + 1e-9, "q is below p and p + q at most 1")
    need(row[2] in ("0.1", "0.05", "0.01", "0.005", "0.001"), "alpha is one of the five values")
    need(0.5 <= want <= 0.99 and 1 <= cap <= 8000, "want from 0.5 to 0.99, cap from 1 to 8000")
    total += cap
need(total <= 40000, "the sum of cap is at most 40000")

need(AT == len(DATA), "extra lines at the end")
