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


def floats(count, lo, hi):
    row = line().split()
    need(len(row) == count and all(lo <= float(v) <= hi for v in row), "%d numbers from %s to %s" % (count, lo, hi))


t = ints(1, 1, 60)[0]
given = made = 0
for _ in range(t):
    head = line().split()
    need(len(head) == 5, "N C H W eps")
    N, C, H, W = (int(v) for v in head[:4])
    need(all(1 <= v <= 512 for v in (N, C, H, W)), "the shape is in range")
    need(0.00001 <= float(head[4]) <= 1, "eps from 0.00001 to 1")
    ask = [int(v) for v in line().split()]
    need(1 <= ask[0] <= 6 and len(ask) == ask[0] + 1, "q and q values of G")
    need(all(1 <= g <= C and C % g == 0 for g in ask[1:]), "each G divides C")
    floats(C, -10, 10)
    floats(C, -10, 10)
    way = line().split()
    if way == ["given"]:
        given += N * C * H * W
        for _ in range(N * C):
            floats(H * W, -1000, 1000)
    else:
        need(len(way) == 3 and way[0] == "made" and all(1 <= int(v) <= 1000 for v in way[1:]), "made a b")
        made += N * C * H * W
need(given <= 20000 and made <= 6000000, "the sums of N * C * H * W")

need(AT == len(DATA), "extra lines at the end")
