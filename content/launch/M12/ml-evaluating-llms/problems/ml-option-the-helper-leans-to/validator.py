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
size = 0
for _ in range(t):
    q, k, m = ints(3, 1, 3000)
    need(k <= 8 and m <= 40, "k is at most 8 and m at most 40")
    size += q * k * m
    need(size <= 100000, "the sum of q k m is at most 100000")
    ints(q, 0, k - 1)
    for i in range(q):
        some = 0
        for o in range(k):
            row = line().split()
            need(len(row) == m + 1, "a length and m values")
            n = int(row[0])
            need(0 <= n <= m, "0 <= length <= m")
            some += n
            values = [float(x) for x in row[1:]]
            need(all(-99 <= v <= 99 and v * 4 == int(v * 4) for v in values), "multiples of 0.25 from -99 to 99")
            need(all(v <= 0 for v in values[:n]), "a real value is at most 0")
        need(some > 0, "every question has an option")

need(AT == len(DATA), "extra lines at the end")
