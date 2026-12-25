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


n, m, q = ints(3, 1)
need(n <= 1000 and m <= 500 and q <= 3000, "a size is too large")
for _ in range(n):
    p = line().split()
    need(len(p) == 2 and p[0] in ("book", "film", "magazine") and 1 <= int(p[1]) <= 1000, "bad item")
last = 1
for _ in range(q):
    p = line().split()
    c = p[0]
    need(c in ("lend", "back", "pay", "lose", "find", "item", "member"), "unknown command")
    need(len(p) == {"lend": 4, "back": 3, "pay": 3}.get(c, 2), "wrong length")
    if c in ("lend", "back"):
        day = int(p[1])
        need(last <= day <= 100000, "days go down")
        last = day
        need(1 <= int(p[2]) <= n, "no such item")
        if c == "lend":
            need(1 <= int(p[3]) <= m, "no such member")
    elif c == "pay":
        need(1 <= int(p[1]) <= m and 1 <= int(p[2]) <= 100000, "bad pay")
    elif c == "member":
        need(1 <= int(p[1]) <= m, "no such member")
    else:
        need(1 <= int(p[1]) <= n, "no such item")

need(AT == len(DATA), "extra lines at the end")
