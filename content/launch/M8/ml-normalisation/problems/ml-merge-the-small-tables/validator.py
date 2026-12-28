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
    k, d = ints(2, 1, 5000)
    need(d <= 200, "D is at most 200")
    total += k * d
    counts = ints(k, 0, 1000)
    need(sum(counts) > 0, "one count is above 0")
    for part in range(2):
        for i in range(k):
            row = [float(x) for x in line().split()]
            need(len(row) == d, "d numbers in a row")
            need(all((0 <= x <= 10000) if part else abs(x) <= 1000000 for x in row), "a number out of range")
            if counts[i] == 0 or (part and counts[i] == 1):
                need(not any(row), "zeros for a table with no spread")
need(total <= 50000, "the sum of K * D is at most 50000")

need(AT == len(DATA), "extra lines at the end")
