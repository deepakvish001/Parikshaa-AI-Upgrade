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
cells = steps = 0
for _ in range(t):
    head = line().split()
    need(len(head) == 4, "n q C b")
    n, q = int(head[0]), int(head[1])
    C = float(head[2])
    need(2 <= n <= 300 and 1 <= q <= 5000 and 0.1 <= C <= 10 and abs(float(head[3])) <= 10, "n, q, C and b are in range")
    cells += n * n
    steps += q
    labels = line().split()
    need(len(labels) == n and set(labels) <= {"1", "-1"}, "n labels")
    a = [float(v) for v in line().split()]
    need(len(a) == n and all(0 <= v <= C for v in a), "n multipliers from 0 to C")
    K = [[float(v) for v in line().split()] for _ in range(n)]
    need(all(len(r) == n and all(abs(v) <= 100 for v in r) for r in K), "n rows of n numbers")
    need(all(K[i][j] == K[j][i] for i in range(n) for j in range(i)), "K is symmetric")
    for _ in range(q):
        i, j = ints(2, 0, n - 1)
        need(i != j, "i and j are different")
need(cells <= 90000 and steps <= 5000, "the sums are in range")

need(AT == len(DATA), "extra lines at the end")
