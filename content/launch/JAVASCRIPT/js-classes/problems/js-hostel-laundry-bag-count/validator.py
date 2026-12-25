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
need(n <= 1000 and q <= 5000, "n or q is too large")
names = line().split()
need(len(names) == n and all(w.isalpha() and w.islower() and len(w) <= 10 for w in names), "bad names")
for _ in range(q):
    w = line().split()
    need(len(w) >= 2 and w[0] in ("add", "take", "show") and len(w) == (2 if w[0] == "show" else 3), "bad command")
    need(1 <= int(w[1]) <= n, "bad bag")
    need(len(w) == 2 or 1 <= int(w[2]) <= 1000, "bad k")

need(AT == len(DATA), "extra lines at the end")
