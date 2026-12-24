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


m = ints(1, 1, 20000)[0]
a = ints(m, -1, 100000)
need(a[0] != -1, "the top node is missing")
need(a[-1] != -1, "there is no -1 at the end")
names = {a[0]}
count = 1
for i in range(1, m):
    need(i <= 2 * count, "an entry has no parent")
    if a[i] != -1:
        need(a[i] >= 1 and a[i] not in names, "numbers must be positive and all different")
        names.add(a[i])
        count += 1
need(count <= 10000, "too many nodes")
s, k = ints(2, 1, 100000)
wanted = ints(k, 1, 100000)
need(s in names, "s is not a station")
need(len(set(wanted)) == k and all(v in names for v in wanted), "the list must hold different stations")

need(AT == len(DATA), "extra lines at the end")
