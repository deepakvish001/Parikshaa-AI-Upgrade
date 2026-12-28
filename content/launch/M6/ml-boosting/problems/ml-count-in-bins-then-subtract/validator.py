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
    m, d, B, lam, low = ints(5, 0, 1000000)
    need(1 <= m <= 20000 and 1 <= d <= 20 and 2 <= B <= 64 and lam <= 100 and low >= 1, "sizes in their limits")
    total += m * d
    table = []
    for _ in range(d):
        row = ints(3 * B, -18000000, 18000000)
        table.append([row[3 * b:3 * b + 3] for b in range(B)])
    sums = [[sum(c[k] for c in row) for k in range(3)] for row in table]
    need(all(s == sums[0] for s in sums), "every feature has the same totals")
    need(2 * m <= sums[0][2] <= 2000000, "the smaller child is not the larger one")
    for _ in range(m):
        row = ints(d + 2, -9, 63)
        g, h = row[0], row[1]
        need(g <= 9 and 1 <= h <= 9 and all(0 <= b < B for b in row[2:]), "a loan in its limits")
        for f in range(d):
            c = table[f][row[2 + f]]
            c[0] -= g
            c[1] -= h
            c[2] -= 1
    for row in table:
        for G, H, size in row:
            need(size >= 0 and size <= H <= 9 * size and abs(G) <= 9 * size, "the larger child's bins are possible")
need(total <= 200000, "the sum of m times d is at most 200000")

need(AT == len(DATA), "extra lines at the end")
