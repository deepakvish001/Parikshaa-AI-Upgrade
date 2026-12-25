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


m, n, q = ints(3, 0, 5000)
need(1 <= m <= 50 and 1 <= n <= 100, "sizes")
names = line().split()
need(len(names) == m and len(set(names)) == m, "names")
for w in names:
    need(1 <= len(w) <= 10 and w.isalpha() and w.islower(), "name")
ints(n, 1, m)
ints(n, 1, m)
for _ in range(q):
    t = line().split()
    need(len(t) >= 3 and t[0] in ("1", "2", "3") and t[1] in ("1", "2"), "operation")
    if t[0] == "1":
        need(len(t) == 4 and 1 <= int(t[2]) <= n and 1 <= int(t[3]) <= n, "swap")
    elif t[0] == "2":
        need(len(t) == 3 and 1 <= len(t[2]) <= 10 and t[2].isalpha(), "word")
    else:
        need(len(t) == 3 and 1 <= int(t[2]) <= n, "day")

need(AT == len(DATA), "extra lines at the end")
