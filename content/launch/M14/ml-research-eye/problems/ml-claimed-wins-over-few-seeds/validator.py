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
cells = asked = 0
for _ in range(t):
    m, s, r, c = ints(4, 1, 5000)
    need(2 <= m <= 1000 and s <= 200 and r <= 20, "sizes")
    cells += m * s
    asked += c
    need(cells <= 20000 and asked <= 5000, "sums of sizes")
    df = ints(r, 1, 1000)
    need(df[0] == 1 and all(p < q for p, q in zip(df, df[1:])), "df starts with 1 and rises")
    tv = [float(v) for v in line().split()]
    need(len(tv) == r and all(1 <= v <= 100 for v in tv) and all(p >= q for p, q in zip(tv, tv[1:])), "table values never rise")
    rows = []
    for _ in range(m):
        row = line().split()
        need(len(row) == s and all(v == "x" or (v.isdigit() and int(v) <= 10000) for v in row), "s scores or x")
        need(any(v != "x" for v in row), "one finished run")
        rows.append([None if v == "x" else int(v) for v in row])
    for _ in range(c):
        a, b = ints(2, 0, m - 1)
        need(a != b, "two different methods")
        d = [p - q for p, q in zip(rows[a], rows[b]) if p is not None and q is not None]
        if len(d) > 1 and len(set(d)) > 1:
            g = sum(d) / len(d)
            sd = (sum((v - g) ** 2 for v in d) / (len(d) - 1)) ** 0.5
            h = [v for x, v in zip(df, tv) if x < len(d)][-1] * sd / len(d) ** 0.5
            need(abs(abs(g) - h) >= 0.00001, "an end of an interval is too close to 0")

need(AT == len(DATA), "extra lines at the end")
