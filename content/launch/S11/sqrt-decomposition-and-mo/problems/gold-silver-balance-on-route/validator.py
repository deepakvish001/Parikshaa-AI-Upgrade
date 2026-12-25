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


n, q = ints(2, 1, 30000)
need(q <= 25000, "too many routes")
ints(n, 1, n)
word = line()
need(len(word) == n and set(word) <= {"G", "S"}, "bad metals")
up = [0, 0]
if n > 1:
    up += ints(n - 1, 1, n)
state = [0] * (n + 1)
state[1] = 2
for i in range(2, n + 1):
    walk = []
    x = i
    while state[x] == 0:
        state[x] = 1
        walk.append(x)
        x = up[x]
    need(state[x] == 2, "the rooms do not form a tree")
    for y in walk:
        state[y] = 2
for _ in range(q):
    ints(2, 1, n)

need(AT == len(DATA), "extra lines at the end")
