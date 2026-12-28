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
    n = ints(1, 2, 150)[0]
    total += n
    table = [ints(n, 0, 1000000) for _ in range(n)]
    need(all(table[i][j] == table[j][i] and (table[i][j] == 0) == (i == j) for i in range(n) for j in range(n)), "symmetric, 0 only on the diagonal")
    live = {i: 1 for i in range(n)}
    while len(live) > 1:
        ids = list(live)
        first = second = float("inf")
        for x, a in enumerate(ids):
            row, size = table[a], live[a]
            for b in ids[:x]:
                v = row[b] / (size * live[b])
                if v < second:
                    if v < first:
                        first, second, pair = v, first, (a, b)
                    else:
                        second = v
        need(second - first > 0.000001, "two pairs of groups are equally close")
        a, b = pair
        for c in ids:
            table[a][c] += table[b][c]
            table[c][a] = table[a][c]
        live[a] += live.pop(b)
need(total <= 400, "the sum of n is at most 400")

need(AT == len(DATA), "extra lines at the end")
