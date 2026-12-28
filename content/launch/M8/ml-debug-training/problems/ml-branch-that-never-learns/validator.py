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
    need(len(head) == 6, "six numbers start a case")
    n, d, k, rounds, steps = map(int, head[:5])
    need(1 <= n <= 2000 and 1 <= d <= 12 and 1 <= k <= 12, "a size is out of range")
    need(1 <= rounds <= 6 and 1 <= steps <= 30 and 0.001 <= float(head[5]) <= 0.1, "rounds, steps or lr out of range")
    total += n
    for _ in range(n):
        need(all(abs(z) <= 3 for z in nums(d + 1, 20)[:d]), "x is at most 3")
    for _ in range(d + k + 1):
        nums(k, 3)
need(total <= 4000, "at most 4000 rows")

need(AT == len(DATA), "extra lines at the end")
