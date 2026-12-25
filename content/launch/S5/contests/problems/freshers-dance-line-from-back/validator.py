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


n, x, k = ints(3, 1, 100000)
need(x <= n and k <= n, "x and k are at most n")
a = [0] + ints(n, 0, n)
held = [False] * (n + 1)
for i in range(1, n + 1):
    if a[i]:
        need(not held[a[i]], "two students hold the same person")
        held[a[i]] = True
back = [0] * (n + 1)
for i in range(1, n + 1):
    if a[i]:
        back[a[i]] = i
seen = 0
for i in range(1, n + 1):
    if a[i] == 0:
        j = i
        while j:
            seen += 1
            j = back[j]
need(seen == n, "a chain of holding comes back on itself")

need(AT == len(DATA), "extra lines at the end")
