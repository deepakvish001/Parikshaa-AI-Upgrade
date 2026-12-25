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


n, r, q = ints(3, 0, 10000)
need(1 <= n <= 17 and r <= n * (n - 1) // 2 and 1 <= q, "n, r or q out of range")
before = [0] * n
for _ in range(r):
    u, v = ints(2, 1, n)
    need(u != v, "a rule needs two different scenes")
    before[v - 1] |= 1 << (u - 1)
done = 0
for _ in range(n):
    for v in range(n):
        if before[v] & done == before[v]:
            done |= 1 << v
need(done == (1 << n) - 1, "the rules must allow a schedule")
for _ in range(q):
    row = [int(x) for x in line().split()]
    need(len(row) >= 2 and row[0] == len(row) - 1, "k must match the scene list")
    need(len(set(row[1:])) == row[0] and all(1 <= s <= n for s in row[1:]), "bad scene list")

need(AT == len(DATA), "extra lines at the end")
