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
work = 0
def row(n):
    r = line().split()
    need(len(r) == n and all(-1000 <= float(x) <= 1000 for x in r), "numbers from -1000 to 1000, as many as asked")
for _ in range(t):
    head = [int(x) for x in line().split()]
    d = head[0]
    need(1 <= d <= 4 and len(head) == d + 2, "d, the lengths, q")
    shape, q = head[1:-1], head[-1]
    n = 1
    for s in shape:
        need(s >= 1, "a length is at least 1")
        n *= s
    need(n <= 50000 and 1 <= q <= 200, "sizes")
    work += n * q
    row(n)
    for _ in range(q):
        word, keep = line().split()
        need(keep in ("keep", "drop"), "keep or drop")
        axes = list(range(d)) if word == "all" else [int(x) for x in word.split(",")]
        need(all(-d <= a < d for a in axes), "axis in range")
        gone = set(a % d for a in axes)
        need(len(gone) == len(axes), "different axes")
        m = 1
        for a in range(d):
            if a not in gone:
                m *= shape[a]
        row(m)
need(work <= 10000000, "total work")

need(AT == len(DATA), "extra lines at the end")
