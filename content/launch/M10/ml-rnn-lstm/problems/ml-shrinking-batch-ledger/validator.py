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


def reals(n, top):
    row = line().split()
    need(len(row) == n and all(abs(float(x)) <= top for x in row), "%d numbers from -%d to %d" % (n, top, top))


t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    N, D, H = ints(3, 1, 3000)
    need(D <= 6 and H <= 64, "D and H are in their limits")
    words = sum(ints(N, 0, 20000))
    total += words
    need(total <= 40000, "the sum of all lengths is at most 40000")
    for _ in range(words):
        reals(D, 10)
    for _ in range(D + H + 1):
        reals(H, 10)

need(AT == len(DATA), "extra lines at the end")
