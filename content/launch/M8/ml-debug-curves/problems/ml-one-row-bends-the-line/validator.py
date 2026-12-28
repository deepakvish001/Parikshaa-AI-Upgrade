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
    need(len(head) == 4, "four numbers start a case")
    n, m, d = map(int, head[:3])
    need(2 <= n <= 20000 and 1 <= m <= 500 and 1 <= d <= 20, "a size is out of range")
    need(n * m <= 2000000, "n * m is at most 2000000")
    need(0.1 <= float(head[3]) <= 100, "lam from 0.1 to 100")
    total += (n + m) * (d + 1)
    for _ in range(n + m):
        row = [float(z) for z in line().split()]
        need(len(row) == d + 1, "d features and y")
        need(all(abs(z) <= 10 for z in row[:-1]) and abs(row[-1]) <= 50, "x up to 10, y up to 50")
need(total <= 145000, "too many numbers in all")

need(AT == len(DATA), "extra lines at the end")
