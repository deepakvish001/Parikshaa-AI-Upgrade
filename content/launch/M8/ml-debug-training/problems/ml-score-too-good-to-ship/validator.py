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
    need(len(head) == 5, "five numbers start a case")
    n, d, k, keep = map(int, head[:4])
    need(4 <= n <= 1000 and 1 <= d <= 200 and 2 <= k <= 10, "a size is out of range")
    need(1 <= keep <= min(d, 10) and 0.1 <= float(head[4]) <= 100, "keep or lam is out of range")
    total += n * d
    fold = ints(n, 0, k - 1)
    need(all(1 <= fold.count(g) <= n - 3 for g in range(k)), "a fold is empty or leaves fewer than 3 rows")
    table = []
    for _ in range(n):
        row = [float(z) for z in line().split()]
        need(len(row) == d + 1 and all(abs(z) <= 100 for z in row), "d + 1 numbers up to 100")
        table.append(row)
    if keep < d:
        for g in range(k):
            cols = list(zip(*[row for row, f in zip(table, fold) if f != g]))
            m = len(cols[0])
            mids = [sum(c) / m for c in cols]
            off = [[z - q for z in c] for c, q in zip(cols, mids)]
            power = [sum(z * z for z in c) for c in off]
            flat = [min(c) == max(c) for c in cols]
            if flat[-1]:
                continue
            r = [0.0 if flat[j] else abs(sum(a * b for a, b in zip(off[j], off[-1]))) / (power[j] * power[-1]) ** 0.5 for j in range(d)]
            order = sorted(range(d), key=lambda j: -r[j])
            edge = r[order[keep]]
            if r[order[keep - 1]] - edge > 1e-9:
                continue
            tied = [j for j in range(d) if abs(r[j] - edge) <= 1e-9]
            if all(flat[j] for j in tied):
                continue
            need(not any(flat[j] for j in tied), "a tie with a column of one value")
            shape = [[z / power[j] ** 0.5 for z in off[j]] for j in tied]
            for s in shape[1:]:
                near = [max(abs(p - g * q) for p, q in zip(shape[0], s)) for g in (1, -1)]
                need(min(near) < 1e-12, "two correlations are too close")
need(total <= 60000, "n times d is at most 60000")

need(AT == len(DATA), "extra lines at the end")
