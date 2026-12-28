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


t = ints(1, 1, 40)[0]
total = 0
for _ in range(t):
    V, d, M, docs, queries, nq, k, marks = ints(8, 0, 5000)
    need(2 <= V <= 1000 and 2 <= d <= 16 and 1 <= nq <= 32 and nq <= M <= 64, "sizes in range")
    need(1 <= docs and 1 <= queries <= 40 and 1 <= k <= 20 and marks < V, "counts in range")
    row = [int(v) for v in line().split()]
    need(len(row) == marks == len(set(row)) and all(1 <= v < V for v in row), "different punctuation tokens")
    tables = []
    for _ in range(V + M):
        row = [float(v) for v in line().split()]
        need(len(row) == d and all(abs(v) <= 5 for v in row), "d numbers from -5 to 5")
        tables.append(row)
    for e in tables[:V]:
        for p in tables[V:]:
            need(sum((a + b) ** 2 for a, b in zip(e, p)) >= 0.0001, "no sum of rows close to zero")
    for i in range(docs + queries):
        row = [int(v) for v in line().split()]
        need(1 <= row[0] <= M and len(row) == row[0] + 1 and all(1 <= v < V for v in row[1:]), "a text")
        if i < docs:
            total += row[0]
need(total <= 100000, "at most 100000 document tokens")

need(AT == len(DATA), "extra lines at the end")
