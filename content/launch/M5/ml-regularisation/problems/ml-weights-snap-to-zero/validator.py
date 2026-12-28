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
    need(len(head) == 3, "a case starts with n d lam")
    n, d, lam = int(head[0]), int(head[1]), float(head[2])
    need(1 <= d <= n <= 2048 and d <= 32 and 0 <= lam <= 1000000, "n, d or lam is out of range")
    total += n
    X = [ints(d, -100, 100) for _ in range(n)]
    ints(n, -100, 100)
    cols = list(zip(*X))
    for a in range(d):
        need(any(cols[a]), "a column is all zeros")
        for b in range(a):
            need(sum(p * q for p, q in zip(cols[a], cols[b])) == 0, "two columns are not orthogonal")
need(total <= 4096, "the sum of n is at most 4096")

need(AT == len(DATA), "extra lines at the end")
