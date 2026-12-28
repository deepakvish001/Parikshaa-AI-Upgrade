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
    m, n, p, limit = ints(4, 1, 40000)
    need(m <= 10000 and n <= 10000 and limit <= 300, "m and n are at most 10000 and limit at most 300")
    total += p
    by, seen = [[] for _ in range(n)], set()
    for _ in range(p):
        row = line().split()
        need(len(row) == 3, "r c value")
        r, c, value = int(row[0]), int(row[1]), float(row[2])
        need(0 <= r < m and 0 <= c < n and -100 <= value <= 100, "a place inside the table, a value of at most 100")
        need((r, c) not in seen, "a place is listed once")
        seen.add((r, c))
        by[c].append(r)
    used, most = [set() for _ in range(m)], 1
    for c in range(n):
        g = 0
        while any(g in used[r] for r in by[c]):
            g += 1
        for r in by[c]:
            used[r].add(g)
        most = max(most, g + 1)
    need(limit == most, "limit must be what one walk over the valves needs")
need(total <= 40000, "the sum of p is at most 40000")

need(AT == len(DATA), "extra lines at the end")
