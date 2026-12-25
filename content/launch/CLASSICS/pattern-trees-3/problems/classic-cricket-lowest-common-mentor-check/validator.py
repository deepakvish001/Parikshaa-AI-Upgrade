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


n, a, b = ints(3, 1, 10**6)
need(n <= 40000, "at most 40000 players")
kids = [None] * (n + 1)
used = [False] * (n + 1)
shirts = set()
for i in range(1, n + 1):
    v, x, y = ints(3, 0, 10**6)
    need(v >= 1, "a jersey number is at least 1")
    need(v not in shirts, "jersey numbers must be different")
    shirts.add(v)
    for c in (x, y):
        if c:
            need(2 <= c <= n, "a child must be a player from 2 to n")
            need(not used[c], "a player has two mentors")
            used[c] = True
    kids[i] = (x, y)
stack = [1]
seen = 0
while stack:
    p = stack.pop()
    seen += 1
    for c in kids[p]:
        if c:
            stack.append(c)
need(seen == n, "every player must be under player 1")

need(AT == len(DATA), "extra lines at the end")
