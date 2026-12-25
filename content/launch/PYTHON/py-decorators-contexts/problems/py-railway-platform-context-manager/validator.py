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


n, q = ints(2, 1, 2000)
need(n <= 8, "too many platforms")
names = line().split()
need(len(names) == n, "board size")
need(all(x == "-" or (x.isalnum() and x.upper() == x and len(x) <= 6) for x in names), "bad morning train")
for _ in range(q):
    w = line().split()
    need(w and w[0].isdigit() and 1 <= int(w[0]) <= 8, "bad k")
    k = int(w[0])
    need(len(w) == 2 * k + 2 and w[-1] in ("ok", "fail"), "bad request")
    for i in range(k):
        p, t = w[1 + 2 * i], w[2 + 2 * i]
        need(p.isdigit() and 1 <= int(p) <= n, "bad platform")
        need(t.isalnum() and t.upper() == t and len(t) <= 6, "bad train")

need(AT == len(DATA), "extra lines at the end")
