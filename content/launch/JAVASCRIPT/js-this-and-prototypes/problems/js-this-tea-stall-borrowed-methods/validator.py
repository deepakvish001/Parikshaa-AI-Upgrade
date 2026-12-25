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


n, q = ints(2, 1)
need(n <= 100 and q <= 2000, "n or q is too large")
for _ in range(n):
    need(len(line().split()) == 1, "bad name")
for _ in range(q):
    p = line().split()
    need(p[0] in ("1", "2", "3", "4"), "bad operation")
    if p[0] == "4":
        length, k = int(p[1]), int(p[2])
        need(0 <= length <= k <= 6 and len(p) == 3 + k, "bad slip")
    else:
        need(len(p) == {"1": 4, "2": 3, "3": 2}[p[0]] and 0 <= int(p[1]) <= n, "bad stall")
        need(all(1 <= int(x) <= 1000 for x in p[2:]), "bad number")

need(AT == len(DATA), "extra lines at the end")
