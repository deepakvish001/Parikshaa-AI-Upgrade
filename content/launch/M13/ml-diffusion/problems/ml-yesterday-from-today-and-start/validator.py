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
size = days = 0
for _ in range(t):
    N, D, T = ints(3, 1, 2000)
    size += N * D
    days += T
    need(T <= 1000, "T is at most 1000")
    row = line().split()
    need(len(row) == T and all(1e-12 <= float(b) <= 0.999 for b in row), "T betas from 1e-12 to 0.999")
    for _ in range(N):
        ints(1, 1, T)
        for _ in range(2):
            row = line().split()
            need(len(row) == D and all(-100 <= float(x) <= 100 for x in row), "D values from -100 to 100")
need(size <= 20000, "the sum of N * D is at most 20000")
need(days <= 5000, "the sum of T is at most 5000")

need(AT == len(DATA), "extra lines at the end")
