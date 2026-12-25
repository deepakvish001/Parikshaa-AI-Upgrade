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


t = ints(1, 1)[0]
need(t <= 60, "t is too large")
for _ in range(t):
    p, m = ints(2, 1)
    need(p <= 30 and m <= 12, "book too large")
    cols = line().split()
    need(len(cols) == 2 * m and len(set(cols)) == 2 * m, "bad columns")
    ks = set()
    for c in cols:
        s, _, k = c.partition("_")
        need(s in ("runs", "balls") and k.isdigit() and 1 <= int(k) <= 99 and k == str(int(k)), "bad column name")
        ks.add(k)
    need(len(ks) == m, "columns do not pair up")
    names = set()
    for _ in range(p):
        row = line().split()
        need(len(row) == 2 * m + 1 and row[0] not in names, "bad row")
        names.add(row[0])
        cell = dict(zip(cols, row[1:]))
        need(all(v == "-" or (v.isdigit() and int(v) <= 200) for v in row[1:]), "bad cell")
        need(all((cell["runs_" + k] == "-") == (cell["balls_" + k] == "-") for k in ks), "half blank match")

need(AT == len(DATA), "extra lines at the end")
