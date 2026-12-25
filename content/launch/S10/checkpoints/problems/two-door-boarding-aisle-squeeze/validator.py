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


m, N = line().split()
m, N = int(m), int(N)
need(1 <= m <= 50000 and 1 <= N <= 10**5, "first line out of range")
seen = set()
for i in range(m):
    d, t, a = line().split()
    t, a = int(t), int(a)
    need(d in ("F", "B") and 0 <= t <= 10**5 and 1 <= a <= N, "bad passenger")
    need((d, t) not in seen, "two passengers enter one door at the same second")
    seen.add((d, t))

need(AT == len(DATA), "extra lines at the end")
