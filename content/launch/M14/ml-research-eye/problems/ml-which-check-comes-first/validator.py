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
one = two = 0
for _ in range(t):
    H, E, K = ints(3, 0, 13)
    need(1 <= H <= 11 and E >= 1 and K <= 3, "H, E or K out of range")
    one += 2 ** H
    two += 2 ** E
    ints(H, 1, 1000)
    ints(H, 1, H)
    if K:
        ints(K, 1, 10000)
    for _ in range(E):
        row = ints(2 + H, 0, 10000)
        need(row[0] >= 1 and row[1] <= K, "price at least 1, kit from 0 to K")
        need(all(x <= 9 for x in row[2:]), "outcomes from 0 to 9")
need(one <= 8192 and two <= 8192, "the sums of 2^H and 2^E are at most 8192")

need(AT == len(DATA), "extra lines at the end")
