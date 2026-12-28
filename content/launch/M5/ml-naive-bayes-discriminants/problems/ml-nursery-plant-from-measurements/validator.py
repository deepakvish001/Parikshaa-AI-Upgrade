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
    need(len(head) == 5, "n D K m floor")
    n, D, K, m = [int(x) for x in head[:4]]
    need(1 <= n <= 20000 and 1 <= D <= 8 and 1 <= K <= 6 and 1 <= m <= 10000, "sizes")
    need(0.01 <= float(head[4]) <= 5, "floor from 0.01 to 5")
    total += (n + m) * D
    seen = set()
    for _ in range(n):
        row = line().split()
        need(len(row) == D + 1 and 0 <= int(row[0]) < K, "a kind and D measurements")
        need(all(0 <= float(x) <= 50 for x in row[1:]), "a measurement from 0 to 50")
        seen.add(int(row[0]))
    need(len(seen) == K, "every kind has a plant")
    for _ in range(m):
        row = line().split()
        need(len(row) == D and all(0 <= float(x) <= 50 for x in row), "D measurements from 0 to 50")
need(total <= 120000, "the table sizes add to at most 120000")

need(AT == len(DATA), "extra lines at the end")
