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
total = answers = 0
for _ in range(t):
    head = ints(3, 0, 5000)
    n, p, q = head
    need(1 <= p <= 300 and 1 <= q <= 300, "d_in and d_out from 1 to 300")
    for size, rows in ((p, max(n, 1)), (q, p), (q, 1)):
        for _ in range(rows):
            r = line().split()
            need(len(r) == size and all(-100 <= float(v) <= 100 for v in r), "a row of values from -100 to 100")
    total += max(n, 1) * p + p * q
    answers += max(n, 1) * q
need(total <= 60000 and answers <= 60000, "at most 60000 numbers")

need(AT == len(DATA), "extra lines at the end")
