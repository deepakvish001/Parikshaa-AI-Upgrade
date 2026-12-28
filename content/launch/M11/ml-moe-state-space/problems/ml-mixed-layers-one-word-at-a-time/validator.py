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


def rows(count, cols, top):
    for _ in range(count):
        r = [float(x) for x in line().split()]
        need(len(r) == cols and all(abs(x) <= top for x in r), "a row of numbers in range")


t = ints(1, 1, 40)[0]
total = 0
for _ in range(t):
    head = line().split()
    need(len(head) == 4, "n d w pattern")
    n, d, w = int(head[0]), int(head[1]), int(head[2])
    need(1 <= n <= 1500 and 1 <= d <= 16 and 1 <= w <= 2000, "n, d or w out of range")
    need(1 <= len(head[3]) <= 6 and set(head[3]) <= set("SA"), "1 to 6 letters S and A")
    total += n
    for kind in head[3]:
        if kind == "S":
            rows(1, d, 1)
            rows(2, d, 5)
        else:
            rows(3 * d, d, 5)
    rows(n, d, 100)
need(total <= 1500, "the sum of n is at most 1500")

need(AT == len(DATA), "extra lines at the end")
