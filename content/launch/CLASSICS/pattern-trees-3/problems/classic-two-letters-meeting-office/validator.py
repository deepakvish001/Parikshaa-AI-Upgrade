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


n, q = line().split()
n, q = int(n), int(q)
need(1 <= n <= 10**5 and 1 <= q <= 10, "n or q out of range")
up = [0] + ints(n, 0, n)
state = [0] * (n + 1)
state[0] = 2
for i in range(1, n + 1):
    way = []
    x = i
    while state[x] == 0:
        state[x] = 1
        way.append(x)
        x = up[x]
    need(state[x] == 2, "following up must end at a head office")
    for v in way:
        state[v] = 2
for _ in range(q):
    ints(2, 1, n)

need(AT == len(DATA), "extra lines at the end")
