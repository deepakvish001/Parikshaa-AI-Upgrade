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
    head = line().split()
    need(len(head) == 4, "four values in the first line of a case")
    n, d, K = (int(x) for x in head[:3])
    need(1 <= d <= 60 and 2 <= K <= 10 and K <= n, "sizes in range")
    need(0.01 <= float(head[3]) <= 10, "ridge from 0.01 to 10")
    total += n * d
    need(total <= 100000, "at most 100000 numbers")
    for _ in range(n):
        r = line().split()
        need(len(r) == d and all(-1000 <= float(x) <= 1000 for x in r), "d numbers from -1000 to 1000")
    need(len(set(ints(n, 0, K - 1))) == K, "every group has a row")

need(AT == len(DATA), "extra lines at the end")
