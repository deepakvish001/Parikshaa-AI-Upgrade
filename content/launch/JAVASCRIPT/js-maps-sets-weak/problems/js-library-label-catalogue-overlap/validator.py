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
need(n <= 20000 and q <= 60000, "n or q is too large")
titles = line().split()
need(len(titles) == n and all(1 <= len(t) <= 8 and t.isalpha() and t.islower() for t in titles), "bad titles")
for _ in range(q):
    w = line().split()
    need(w[0] in ("T", "U", "W", "C", "S") and len(w) == (2 if w[0] == "W" else 3), "bad command")
    a = [int(x) for x in w[1:]]
    if w[0] in "TU":
        need(1 <= a[0] <= n and 1 <= a[1] <= 100000, "bad copy or label")
    elif w[0] == "C":
        need(all(1 <= x <= 100000 for x in a), "bad label")
    else:
        need(all(1 <= x <= n for x in a), "bad copy")

need(AT == len(DATA), "extra lines at the end")
