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
    need(len(row) == 4 and row[0].isdigit() and row[1].isdigit(), "n, rounds, mu, sigma")
    n, rounds, mu, sigma = int(row[0]), int(row[1]), float(row[2]), float(row[3])
    need(1 <= n <= 20000 and 1 <= rounds <= 50, "n or rounds is out of range")
    need(0 <= mu <= 1000 and 0.01 <= sigma <= 1000, "mu or sigma is out of range")
    total += n
    times = line().split()
    need(len(times) == n, "n times")
    for x in times:
        need(0 <= float(x[:-1] if x[-1] == "+" else x) <= 1000, "a time is from 0 to 1000")
need(total <= 20000, "the sum of n is at most 20000")

need(AT == len(DATA), "extra lines at the end")
