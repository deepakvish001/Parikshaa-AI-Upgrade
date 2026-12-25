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


def code(x):
    return x.isalpha() and x.isupper() and len(x) <= 3
t = ints(1, 1, 300)[0]
total = 0
for _ in range(t):
    r = ints(1, 0, 26)[0]
    olds = []
    for _ in range(r):
        a = line().split()
        need(len(a) == 2 and code(a[0]) and code(a[1]), "bad rename")
        olds.append(a[0])
    need(len(set(olds)) == r, "old code twice")
    m = ints(1, 1, 50)[0]
    cs, used = [], []
    for _ in range(m):
        a = line().split()
        need(len(a) == 2 and code(a[0]), "bad sorting row")
        cs.append(a[0])
        used.append(a[1])
    need(len(set(cs)) == m, "code twice")
    b = ints(1, 1, 10)[0]
    bags = line().split()
    need(len(bags) == b and len(set(bags)) == b and all(x.islower() and len(x) <= 8 for x in bags), "bad bags")
    need(set(used) <= set(bags), "unknown bag")
    n = ints(1, 1, 20000)[0]
    total += n
    ps = line().split()
    need(len(ps) == n and all(code(x) for x in ps), "bad parcels")
need(total <= 20000, "too many parcels")

need(AT == len(DATA), "extra lines at the end")
