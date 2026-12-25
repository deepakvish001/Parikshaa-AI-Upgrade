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


q = ints(1, 1)[0]
need(q <= 20000, "q is too large")
size = 0
made = 0
for _ in range(q):
    a = [int(x) for x in line().split()]
    need(a and 1 <= a[0] <= 6 and len(a) == {1: 3, 2: 2, 3: 1, 4: 2, 5: 4, 6: 2}[a[0]], "bad operation")
    if a[0] == 1:
        need(1 <= a[1] <= 2000 and 0 <= a[2] <= 1000000, "bad garland")
    elif a[0] != 3:
        need(0 <= a[1] < size, "no garland there")
    if a[0] == 5:
        need(0 <= a[2] < 2000 and 0 <= a[3] <= 1000000, "bad set")
    if a[0] in (1, 2):
        made += 1
        size += 1
    elif a[0] == 4:
        size -= 1
need(made <= 2000, "too many garlands")

need(AT == len(DATA), "extra lines at the end")
