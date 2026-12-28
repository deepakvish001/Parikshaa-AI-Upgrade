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


def rows(count, d):
    for _ in range(count):
        r = line().split()
        need(len(r) == d and all(-1e6 <= float(x) <= 1e6 for x in r), "d measurements in range")


for _ in range(t):
    head = line().split()
    need(len(head) == 5, "five values in the first line of a case")
    n, d, K, m = (int(x) for x in head[:4])
    blend = float(head[4])
    need(1 <= d <= 40 and 1 <= K <= 10 and 1 <= m <= 20000 and 0 <= blend <= 1, "sizes in range")
    total += (n + m) * d
    need(total <= 80000, "at most 80000 measurements")
    rows(n, d)
    kinds = ints(n, 0, K - 1)
    sizes = [kinds.count(k) for k in range(K)]
    need(min(sizes) >= 2, "every species has two plants")
    need(n - K >= d if blend > 0 else min(sizes) > d, "enough plants for matrices that can be inverted")
    rows(m, d)

need(AT == len(DATA), "extra lines at the end")
