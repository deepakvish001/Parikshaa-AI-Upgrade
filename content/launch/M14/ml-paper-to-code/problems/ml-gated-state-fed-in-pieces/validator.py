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


t = ints(1, 1, 30)[0]
work = 0


def table(rows, width, top=20):
    for _ in range(rows):
        row = line().split()
        need(len(row) == width and all(-20 <= float(x) <= top for x in row), "a row of %d numbers from -20 to %d" % (width, top))


for _ in range(t):
    D, E, N, K, Q, P = ints(6, 1, 300)
    need(D <= 16 and E <= 256 and N <= 32 and K <= 8 and Q <= 8, "sizes in range")
    total = sum(ints(P, 1, 3000))
    need(total <= 3000, "the lengths of a case are at most 3000 together")
    work += E * N * total
    table(D, 2 * E)
    table(E, K)
    table(1, E)
    table(E, Q + 2 * N)
    table(Q, E)
    table(1, E)
    table(E, N, 5)
    table(1, E)
    table(E, D)
    table(total, D)
need(work <= 25000000, "the sum of E * N * (all lengths) is at most 25000000")

need(AT == len(DATA), "extra lines at the end")
