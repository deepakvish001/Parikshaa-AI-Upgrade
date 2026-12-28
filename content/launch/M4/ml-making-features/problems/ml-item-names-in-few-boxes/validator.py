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
lines_total = cells_total = 0


def names(count):
    row = line().split(" ")
    need(len(row) == count, "the wrong number of names")
    need(all(1 <= len(w) <= 10 and all("a" <= c <= "z" for c in w) for w in row), "a name has 1 to 10 letters a to z")


for _ in range(t):
    T, N, n, k = ints(4, 1, 20000)
    need(k <= 1000, "k is at most 1000")
    lines_total += T + N
    cells_total += n * (k + 1)
    names(T)
    names(N)
    ints(N, 0, n - 1)
    ints(N, 1, 1000)
need(lines_total <= 30000, "the sum of T + N is at most 30000")
need(cells_total <= 40000, "the sum of n (k + 1) is at most 40000")

need(AT == len(DATA), "extra lines at the end")
