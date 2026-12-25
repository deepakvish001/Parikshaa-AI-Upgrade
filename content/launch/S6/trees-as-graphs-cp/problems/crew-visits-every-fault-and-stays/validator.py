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


def tree(n, k):
    boss = list(range(n + 1))

    def top(x):
        while boss[x] != x:
            boss[x] = boss[boss[x]]
            x = boss[x]
        return x

    rows = []
    for _ in range(n - 1):
        r = ints(k, 0, 10**9)
        need(1 <= r[0] <= n and 1 <= r[1] <= n, "a joint number is out of range")
        a, b = top(r[0]), top(r[1])
        need(a != b, "the joints must form one tree")
        boss[a] = b
        rows.append(r)
    return rows
n, s, k = ints(3, 1, 4 * 10**4)
need(s <= n and k <= n, "s and k must fit n")
f = ints(k, 1, n)
need(len(set(f)) == k, "faults must be different")
for r in tree(n, 3):
    need(1 <= r[2] <= 10**4, "a length is out of range")

need(AT == len(DATA), "extra lines at the end")
