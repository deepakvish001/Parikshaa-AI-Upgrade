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


def row(cols):
    got = [float(x) for x in line().split()]
    need(len(got) == cols and all(-1000 <= x <= 1000 for x in got), "a row of numbers from -1000 to 1000")
    return got


for _ in range(t):
    n, d, m = ints(3, 1, 2000)
    need(d <= 16 and m <= 16, "d and m are at most 16")
    total += n * (d + m)
    q = row(d)
    for _ in range(n):
        need(abs(sum(a * b for a, b in zip(q, row(d)))) <= 1000001, "a score is at most a million")
    for _ in range(n):
        row(m)
need(total <= 64000, "the sum of n * (d + m) is at most 64000")

need(AT == len(DATA), "extra lines at the end")
