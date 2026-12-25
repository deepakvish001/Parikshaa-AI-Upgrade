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


n, m = ints(2, 1, 35000)
need(2 <= n <= 15000 and m >= n - 1, "n or m out of range")
roads = []
for _ in range(m):
    a, b, w = ints(3, 1, 10**9)
    need(a <= n and b <= n and a != b, "bad road")
    roads.append((w, a, b))


def forest(picked):
    comp = list(range(n + 1))
    total = used = 0
    for w, a, b in picked:
        while comp[a] != a:
            comp[a] = comp[comp[a]]
            a = comp[a]
        while comp[b] != b:
            comp[b] = comp[comp[b]]
            b = comp[b]
        if a != b:
            comp[a] = b
            total += w
            used += 1
    return used, total


used, total = forest(roads[:n - 1])
need(used == n - 1, "the plan has a cycle")
need(total == forest(sorted(roads))[1], "the plan is not a cheapest network")

need(AT == len(DATA), "extra lines at the end")
