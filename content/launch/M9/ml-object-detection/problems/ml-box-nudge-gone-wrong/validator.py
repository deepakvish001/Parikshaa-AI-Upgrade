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
    need(len(head) == 6, "n, four weights and the limit")
    n = int(head[0])
    need(1 <= n <= 5000 and all(1 <= float(x) <= 20 for x in head[1:5]) and 0.1 <= float(head[5]) <= 5, "n, weights and limit in range")
    total += n
    for _ in range(n):
        row = [float(x) for x in line().split()]
        need(len(row) == 12, "12 numbers a line")
        need(all(abs(row[i]) <= 5000 for i in (0, 1, 4, 5)), "middles from -5000 to 5000")
        need(all(0.5 <= row[i] <= 2000 for i in (2, 3, 6, 7)), "sizes from 0.5 to 2000")
        need(all(abs(v) <= 1000 for v in row[8:]), "predicted numbers from -1000 to 1000")
need(total <= 5000, "the sum of n is at most 5000")

need(AT == len(DATA), "extra lines at the end")
