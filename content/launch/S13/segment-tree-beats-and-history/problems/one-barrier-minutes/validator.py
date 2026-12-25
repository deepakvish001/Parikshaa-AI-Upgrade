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


n, q = ints(2, 1)
need(n <= 200000 and q <= 30000, "n or q is too large")
clock = asked = 0
standing = set()
for i in range(1, q + 1):
    e = ints()
    need(e[0] in (1, 2, 3) and len(e) == (3 if e[0] == 2 else 4), "an event is 1 t l r, 2 t k or 3 t l r")
    need(clock <= e[1] <= 10**9, "the minute goes down or is above 10^9")
    clock = e[1]
    if e[0] == 2:
        need(e[2] in standing, "event k is not a team that still has its barriers")
        standing.discard(e[2])
    else:
        need(1 <= e[2] <= e[3] <= n, "1 <= l <= r <= n does not hold")
    if e[0] == 1:
        standing.add(i)
    asked += e[0] == 3
need(asked > 0, "no event of type 3")

need(AT == len(DATA), "extra lines at the end")
