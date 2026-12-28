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
for _ in range(t):
    head = line().split()
    need(len(head) == 5, "K rate lam M tol")
    k, rate, lam, rounds, tol = int(head[0]), float(head[1]), float(head[2]), int(head[3]), float(head[4])
    need(1 <= k <= 20000 and 0.000001 <= rate <= 1 and 0 <= lam <= 100000, "K, rate and lam in range")
    need(0 <= rounds <= 10 ** 12 and 0.001 <= tol <= 100, "M and tol in range")
    total += k
    row = line().split()
    need(len(row) == k and all(-1000 <= float(v) <= 1000 for v in row), "K gaps from -1000 to 1000")
    ints(k, 1, 1000000)
need(total <= 20000, "the sum of K is at most 20000")

need(AT == len(DATA), "extra lines at the end")
