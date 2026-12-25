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


n, m, s, t = ints(4, 1)
need(2 <= n <= 50000 and n - 1 <= m <= 70000, "n or m is out of range")
need(s <= n and t <= n and s != t, "s or t is wrong")
seen, boss = set(), list(range(n + 1))
def top(x):
    while boss[x] != x:
        boss[x] = boss[boss[x]]
        x = boss[x]
    return x
for _ in range(m):
    a, b = ints(2, 1, n)
    need(a != b and (min(a, b), max(a, b)) not in seen, "a track is repeated or joins a station to itself")
    seen.add((min(a, b), max(a, b)))
    boss[top(a)] = top(b)
need(len({top(v) for v in range(1, n + 1)}) == 1, "the metro is not connected")

need(AT == len(DATA), "extra lines at the end")
