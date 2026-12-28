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
    n, k = ints(2, 1, 200)
    total += n * (n + k)
    for i in range(n):
        row = line().split()
        need(len(row) == n and all(abs(float(x)) <= 1000 for x in row), "n numbers of U, at most 1000 in size")
        need(abs(float(row[i])) >= 0.1, "a diagonal number is at least 0.1 in size")
    for i in range(n):
        row = line().split()
        need(len(row) == k and all(abs(float(x)) <= 1000 for x in row), "k numbers of B, at most 1000 in size")
need(total <= 80000, "the sum of n (n + k) is at most 80000")

need(AT == len(DATA), "extra lines at the end")
