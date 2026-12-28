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
total = 0
for _ in range(t):
    T, H, I, N, E = ints(5, 1, 1000)
    need(T <= 400 and H <= 20 and I <= 5 and E <= N, "sizes")
    total += I * N * H
    grip, lam, sd0, p, v = [float(x) for x in line().split()]
    need(0 <= grip <= 1 and 0 <= lam <= 10 and 0 < sd0 <= 2 and abs(p) <= 100 and abs(v) <= 2, "the cart")
    track = [float(x) for x in line().split()]
    gust = [float(x) for x in line().split()]
    need(len(track) == T and all(abs(x) <= 100 for x in track), "track")
    need(len(gust) == T and all(abs(x) <= 2 for x in gust), "gust")
    for _ in range(I * N):
        row = line().split()
        need(len(row) == H and all(abs(float(x)) <= 5 for x in row), "H draws")
need(total <= 80000, "the sum of I N H is at most 80000")

need(AT == len(DATA), "extra lines at the end")
