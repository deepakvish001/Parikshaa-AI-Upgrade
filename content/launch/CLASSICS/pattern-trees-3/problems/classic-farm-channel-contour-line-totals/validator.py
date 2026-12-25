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
kids = [None] * (n + 1)
used = [False] * (n + 1)
for i in range(1, n + 1):
    v, a, b = ints(3, 0, 10**6)
    for c in (a, b):
        if c:
            need(2 <= c <= n, "a child must be a pump from 2 to n")
            need(not used[c], "a pump is fed twice")
            used[c] = True
    kids[i] = (a, b)
stack = [1]
seen = 0
while stack:
    x = stack.pop()
    seen += 1
    for c in kids[x]:
        if c:
            stack.append(c)
need(seen == n, "every pump must be reached from pump 1")

need(AT == len(DATA), "extra lines at the end")
