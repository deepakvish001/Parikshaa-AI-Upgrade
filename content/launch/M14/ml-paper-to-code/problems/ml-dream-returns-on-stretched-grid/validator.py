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


def numbers(width, lo, hi):
    row = line().split()
    need(len(row) == width and all(lo <= float(x) <= hi for x in row), "a row of %d numbers from %g to %g" % (width, lo, hi))
    return row


for _ in range(t):
    U, B, H, K, A = ints(5, 1, 63)
    need(U <= 8 and B <= 32 and H <= 30 and K >= 2 and 2 <= A <= 10, "sizes in range")
    row = numbers(5, 0, 10)
    need(1 <= float(row[0]) and all(float(x) <= 1 for x in row[1:]), "settings in range")
    total += U * B * (H + 1) * K
    for _ in range(U):
        for _ in range(B):
            numbers(H, -10, 10)
        for _ in range(B):
            numbers(H, -50, 50)
        for _ in range(B * (H + 1)):
            numbers(K, -50, 50)
        for _ in range(B * H):
            row = numbers(A + 1, -50, 50)
            need(row[A].isdigit() and int(row[A]) < A, "the action is a number from 0 to A - 1")
need(total <= 70000, "the sum of U * B * (H + 1) * K is at most 70000")

need(AT == len(DATA), "extra lines at the end")
