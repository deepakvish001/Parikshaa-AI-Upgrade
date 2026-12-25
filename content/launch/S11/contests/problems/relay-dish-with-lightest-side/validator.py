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


n = ints(1, 1, 40000)[0]
ints(n, 0, 10**6)
d = line()
need(len(d) == n and set(d) <= {"0", "1"} and "1" in d, "bad dish string")
root = list(range(n + 1))
def top(x):
    while root[x] != x:
        root[x] = root[root[x]]
        x = root[x]
    return x
for _ in range(n - 1):
    u, v = ints(2, 1, n)
    a, b = top(u), top(v)
    need(a != b, "the links do not form a tree")
    root[a] = b

need(AT == len(DATA), "extra lines at the end")
