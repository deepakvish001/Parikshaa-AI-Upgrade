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


t = ints(1, 1, 60)[0]
size = total = 0
ok = lambda w: 1 <= len(w) <= 12 and all("a" <= c <= "z" for c in w)
for _ in range(t):
    V, n, slip, far = ints(4, 0, 1500)
    need(1 <= V <= 200 and n >= 1 and slip <= 1000 and far <= 3, "sizes in range")
    size += (V + 1) ** 2
    total += n
    names = line().split()
    need(len(names) == V and len(set(names)) == V and all(map(ok, names)), "V different names")
    for _ in range(V + 1):
        ints(V + 1, 0, 1000)
    typed = line().split()
    need(len(typed) == n and all(map(ok, typed)), "n typed names")
need(size <= 45000 and total <= 1500, "the sums of (V + 1)^2 and n")

need(AT == len(DATA), "extra lines at the end")
