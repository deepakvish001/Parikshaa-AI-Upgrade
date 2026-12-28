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


import math


def numbers(count, top):
    row = [float(v) for v in line().split()]
    need(len(row) == count and all(abs(v) <= top and v * 1024 % 1 == 0 for v in row), "a row of numbers is wrong")
    return row


t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    head = line().split()
    need(len(head) == 4, "four numbers start a case")
    k, n, low, high = int(head[0]), int(head[1]), float(head[2]), float(head[3])
    need(1 <= k <= 8 and 1 <= n <= 2000 and -8 <= low < high <= 4, "k, n or the band out of range")
    for _ in range(k):
        s = ints(1, 1, 1000)[0]
        total += n * s
        w = numbers(s, 64)
        for _ in range(n):
            step = numbers(s, 8)
            a, b = sum(v * v for v in step), sum(v * v for v in w)
            if a > 0 and b > 0:
                q = 0.5 * math.log10(a / b)
                need(abs(q - low) > 1e-9 and abs(q - high) > 1e-9, "a move lies on the edge of the band")
            w = [p + q for p, q in zip(w, step)]
need(total <= 60000, "at most 60000 added numbers")

need(AT == len(DATA), "extra lines at the end")
