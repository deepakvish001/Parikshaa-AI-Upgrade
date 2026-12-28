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
rides = guesses = 0


def numbers(count, lo, hi):
    row = line().split()
    need(len(row) == count and all(lo <= float(x) <= hi for x in row), "a row has a wrong length or a value out of range")
    return [float(x) for x in row]


for _ in range(t):
    n, d, q, lam = numbers(4, 0, 5000)
    need(n == int(n) >= 1 and d == int(d) and 1 <= d <= 20 and q == int(q) and 1 <= q <= 1000 and lam <= 100, "n, d, q or lam is out of range")
    n, d, q = int(n), int(d), int(q)
    rides += n * (d + 2)
    guesses += q * (d + 1)
    for _ in range(n):
        need(0 <= numbers(d + 2, -1000, 1000)[-1] <= 100, "a trust is from 0 to 100")
    for _ in range(q):
        numbers(d + 1, -1000, 1000)
need(rides <= 100000 and guesses <= 25000, "the input is too large")

need(AT == len(DATA), "extra lines at the end")
