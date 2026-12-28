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
    k, n = ints(2, 1, 20000)
    need(k <= 20, "k is at most 20")
    total += (k + 2) * n
    row = line().split()
    need(len(row) == n and all(x == "-inf" or abs(float(x)) <= 5000 for x in row), "n logs, or -inf")
    need(any(x != "-inf" for x in row), "one finite log at least")
    for i in range(k + 1):
        row = line().split()
        need(len(row) == n and all(abs(float(x)) <= (1000 if i else 5000) for x in row), "n numbers in range")
need(total <= 80000, "the sum of (k + 2) n is at most 80000")

need(AT == len(DATA), "extra lines at the end")
