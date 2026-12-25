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


head = ints(4, 0, 25000)
n, h, r, m = head
need(n >= 1, "n must be at least 1")
need(h <= 20000 and 1 <= r <= 20000, "h or r out of range")
for _ in range(h + r):
    x = line().split()
    need(len(x) == 2 and 1 <= int(x[0]) <= n and 1 <= int(x[1]) <= 10**6, "bad branch or title")
for _ in range(m):
    ints(2, 1, n)

need(AT == len(DATA), "extra lines at the end")
