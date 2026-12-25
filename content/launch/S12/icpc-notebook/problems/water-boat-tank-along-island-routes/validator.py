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


n, q, C = ints(3, 1, 10**9)
need(n <= 16000 and q <= 16000, "too large")
ints(n, -10**9, 10**9)
link = list(range(n + 1))
def root(x):
    while link[x] != x:
        link[x] = link[link[x]]
        x = link[x]
    return x
for _ in range(n - 1):
    u, v = ints(2, 1, n)
    need(root(u) != root(v), "not a tree")
    link[root(u)] = root(v)
asked = 0
for _ in range(q):
    text = line().split()
    need(all(s.lstrip("-").isdigit() for s in text), "not numbers")
    op = [int(s) for s in text]
    if op[0] == 1:
        need(len(op) == 4 and 1 <= op[1] <= n and 1 <= op[2] <= n and 0 <= op[3] <= C, "bad query")
        asked += 1
    else:
        need(len(op) == 3 and op[0] == 2 and 1 <= op[1] <= n and -10**9 <= op[2] <= 10**9, "bad update")
need(asked > 0, "no query")

need(AT == len(DATA), "extra lines at the end")
