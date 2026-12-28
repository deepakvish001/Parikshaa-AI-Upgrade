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


t = ints(1, 1, 10)[0]
for _ in range(t):
    seed, kind, n, d, m = ints(5, 0, 10 ** 9)
    need(kind <= 4 and 16 <= n <= 2000 and 3 <= d <= 16 and 8 <= m <= 500, "the sizes of the ticket")
    labels = set()
    for i in range(n + m):
        row = line().split(" ")
        need(len(row) == d + (i < n), "the count of numbers in a row")
        need(all(v == "?" or -20000 < float(v) < 20000 for v in row[:d]), "a reading between -20000 and 20000, or ?")
        if i < n:
            need(row[d] in ("0", "1"), "a label is 0 or 1")
            labels.add(row[d])
    need(len(labels) == 2, "both labels occur")

need(AT == len(DATA), "extra lines at the end")
