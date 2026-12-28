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


def nums(m, top):
    row = [float(z) for z in line().split()]
    need(len(row) == m and all(abs(z) <= top for z in row), "%d numbers up to %d" % (m, top))
    return row


for _ in range(t):
    head = line().split()
    need(len(head) == 7, "seven numbers start a case")
    n, d, epochs, size, every = map(int, head[:5])
    need(1 <= n <= 10000 and 1 <= d <= 8 and 1 <= epochs <= 10, "a size is out of range")
    need(1 <= size <= 10000 and 1 <= every <= 10000, "size or every is out of range")
    need(0.0001 <= float(head[5]) <= 0.1 and 0.01 <= float(head[6]) <= 1000000, "lr or limit is out of range")
    total += n * epochs
    nums(d, 5)
    for _ in range(n):
        need(all(abs(z) <= 5 for z in nums(d + 1, 50)[:d]), "x is at most 5")
need(total <= 20000, "n times epochs is at most 20000")

need(AT == len(DATA), "extra lines at the end")
