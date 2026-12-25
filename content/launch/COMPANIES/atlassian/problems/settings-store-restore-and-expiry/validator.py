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


q = ints(1, 1, 30000)[0]
asks = 0
for i in range(1, q + 1):
    p = line().split()
    need(len(p) > 0 and p[0] in ("SET", "RESTORE", "GET", "COUNT"), "bad command")
    need(len(p) == {"SET": 4, "RESTORE": 2, "GET": 2, "COUNT": 1}[p[0]], "bad arguments")
    a = [int(x) for x in p[1:]]
    if p[0] == "SET":
        need(1 <= a[0] <= 10**5 and 1 <= a[1] <= 10**6 and 1 <= a[2] <= 10**6, "SET out of range")
    elif p[0] == "RESTORE":
        need(0 <= a[0] < i, "RESTORE out of range")
    elif p[0] == "GET":
        need(1 <= a[0] <= 10**5, "GET out of range")
        asks += 1
    else:
        asks += 1
need(asks >= 1, "no question")

need(AT == len(DATA), "extra lines at the end")
