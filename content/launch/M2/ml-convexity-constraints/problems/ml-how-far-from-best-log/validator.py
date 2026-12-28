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
    need(len(parts) == count and all(abs(float(z)) <= top for z in parts), "the right count of numbers in range")
    need(all(float(z) * 4 == int(float(z) * 4) for z in parts), "multiples of 0.25")


for _ in range(t):
    head = line().split()
    need(len(head) == 4, "four numbers in the first line of a case")
    n, d, K, lam = int(head[0]), int(head[1]), int(head[2]), float(head[3])
    need(min(n, d, K) >= 1 and max(n, d, K) <= 500, "sizes from 1 to 500")
    need(0.25 <= lam <= 100000 and lam * 4 == int(lam * 4), "lam in range")
    total += (n + K) * d
    need(total <= 360000, "the sum of (n + K) times d is at most 360000")
    row(n, 1000)
    for _ in range(n):
        row(d, 10)
    for _ in range(K):
        row(d, 50)

need(AT == len(DATA), "extra lines at the end")
