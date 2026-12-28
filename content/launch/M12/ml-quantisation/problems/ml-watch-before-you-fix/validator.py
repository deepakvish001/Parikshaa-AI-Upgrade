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
    need(len(head) == 6 and all(a.isdigit() for a in head[:4]), "k, n, u, b, m and p")
    k, n, u, b = (int(a) for a in head[:4])
    need(1 <= k <= 1000 and 1 <= n <= 60000 and 1 <= u <= 60000 and 2 <= b <= 8, "sizes in range")
    need(0 <= float(head[4]) <= 0.99 and 0 <= float(head[5]) <= 49, "m and p in range")
    total += k * n + u
    need(total <= 80000, "the sum of k * n + u is at most 80000")
    for size in [n] * k + [u]:
        row = line().split()
        need(len(row) == size and all(-1000 <= float(a) <= 1000 for a in row), "values from -1000 to 1000")

need(AT == len(DATA), "extra lines at the end")
