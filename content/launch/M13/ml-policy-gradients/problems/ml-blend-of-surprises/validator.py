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


c = ints(1, 1, 60)[0]
total = 0
for _ in range(c):
    head = line().split()
    need(len(head) == 4, "T, N, gamma and lam")
    T, N, gamma, lam = int(head[0]), int(head[1]), float(head[2]), float(head[3])
    need(1 <= T <= 1000 and 1 <= N <= 2000 and 0 <= gamma <= 1 and 0 <= lam <= 1, "T, N, gamma or lam out of range")
    total += T * N
    for _ in range(2 * T + 1):
        row = [float(x) for x in line().split()]
        need(len(row) == N and all(abs(x) <= 100 for x in row), "N numbers in range")
    m = ints(1, 0, T * N)[0]
    seen = set()
    for _ in range(m):
        e = line().split()
        need(len(e) == 4, "row, robot, kind and value")
        t, i, k = int(e[0]), int(e[1]), int(e[2])
        need(0 <= t < T and 0 <= i < N and 1 <= k <= 3 and abs(float(e[3])) <= 100, "a trip end out of range")
        need((t, i) not in seen, "a cell comes twice")
        seen.add((t, i))
need(total <= 30000, "the sum of T times N is at most 30000")

need(AT == len(DATA), "extra lines at the end")
