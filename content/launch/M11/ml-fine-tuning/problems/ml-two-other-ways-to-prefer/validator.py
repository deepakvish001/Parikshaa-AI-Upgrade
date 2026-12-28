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
sums = [0, 0, 0]
for _ in range(t):
    head = line().split()
    need(len(head) == 6, "a case starts with m, n, k, tau, beta and c")
    size = [int(x) for x in head[:3]]
    tau, beta, c = (float(x) for x in head[3:])
    need(all(1 <= x <= 20000 for x in size), "m, n and k from 1 to 20000")
    need(0.05 <= tau <= 5 and 0.01 <= beta <= 5 and 0.1 <= c <= 5, "tau, beta and c in their ranges")
    sums = [a + b for a, b in zip(sums, size)]
    for count in (size[0], size[0], size[1]):
        row = line().split()
        need(len(row) == count and all(-50 <= float(x) <= 50 for x in row), "log-ratios from -50 to 50")
    ints(size[1], 0, 1)
    row = line().split()
    need(len(row) == size[2] and all(-50 <= float(x) <= 50 for x in row), "k log-ratios from -50 to 50")
need(max(sums) <= 20000, "each sum of sizes is at most 20000")

need(AT == len(DATA), "extra lines at the end")
