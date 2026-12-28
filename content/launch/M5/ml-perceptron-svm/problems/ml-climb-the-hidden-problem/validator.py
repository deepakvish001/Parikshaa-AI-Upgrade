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
total = visits = 0
for _ in range(t):
    head = line().split()
    need(len(head) == 5, "n d K cap_leak cap_sound")
    n, d, K = map(int, head[:3])
    need(1 <= n <= 5000 and 1 <= d <= 50 and 1 <= K <= 200, "n, d and K are in range")
    need(all(0.01 <= float(v) <= 10 for v in head[3:]), "caps are from 0.01 to 10")
    total += n * d
    visits += n * K
    for _ in range(n):
        row = line().split()
        need(len(row) == d + 1 and row[d] in ("1", "-1"), "d numbers and a label")
        need(all(abs(float(v)) <= 10 for v in row), "a number is from -10 to 10")
need(total <= 60000 and visits <= 60000, "the sums are in range")

need(AT == len(DATA), "extra lines at the end")
