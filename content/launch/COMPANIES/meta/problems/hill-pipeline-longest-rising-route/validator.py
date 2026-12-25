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


n, d = ints(2, 1, 2 * 10**9)
need(n <= 30000, "n too large")
seen = [False] * (n + 1)
for i in range(1, n + 1):
    h, a, b = ints(3, -10**9, 10**9)
    for child in (a, b):
        need(child == 0 or i < child <= n, "bad child number")
        if child:
            need(not seen[child], "two parents")
            seen[child] = True
need(all(seen[2:]), "a tank has no parent")

need(AT == len(DATA), "extra lines at the end")
