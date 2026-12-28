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
    need(len(head) == 4, "K, d, keep and scale")
    k, d, keep, scale = int(head[0]), int(head[1]), int(head[2]), float(head[3])
    need(1 <= k <= 50 and 1 <= d <= 20000 and 1 <= keep <= 100, "K, d and keep in the limits")
    need(0 < scale <= 5 and len(head[3].partition(".")[2]) <= 2, "scale above 0, at most 5, 2 decimals")
    total += k * d
    need(total <= 100000, "the sum of K times d is at most 100000")
    ints(k, 1, 1000000)
    for _ in range(k + 1):
        ints(d, -100000, 100000)

need(AT == len(DATA), "extra lines at the end")
