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
    need(len(head) == 3, "a case starts with n d lam")
    n, d, lam = int(head[0]), int(head[1]), float(head[2])
    need(1 <= n <= 4000 and 1 <= d <= 20 and 0.5 <= lam <= 10000, "n, d or lam is out of range")
    total += n
    for _ in range(n):
        row = [float(v) for v in line().split()]
        need(len(row) == d + 1, "d features and a rent")
        need(all(-20 <= v <= 20 for v in row[:d]) and 0 <= row[d] <= 500, "a feature or a rent is out of range")
need(total <= 4000, "the sum of n is at most 4000")

need(AT == len(DATA), "extra lines at the end")
