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


def row(count, top):
    parts = line().split()
    need(len(parts) == count, "the right count of numbers in a line")
    need(all(abs(float(z)) <= top for z in parts), "numbers in range")
    need(all(len(z.split(".")[1]) <= 2 for z in parts if "." in z), "at most 2 decimals")
    return parts


for _ in range(t):
    d, m, p, K = ints(4, 0, 3000)
    need(1 <= d <= 40 and m <= 40 and p <= 40 and K >= 1, "sizes in range")
    total += K * (d + m + p)
    need(total <= 60000, "the sum of K times (d + m + p) is at most 60000")
    for _ in range(d):
        row(d, 1000)
    row(d, 1000000)
    for _ in range(m + p):
        row(d + 1, 1000000)
    for _ in range(K):
        row(d + m + p, 1000)

need(AT == len(DATA), "extra lines at the end")
