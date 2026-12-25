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


n, q = ints(2, 1, 30000)
q <= 25000 or need(False, "too many questions")
pages = ints(n, 1, 10**6)
last = 0
for _ in range(q):
    e, k, x, y = ints(4, 0, 10**6)
    l = e ^ last
    need(1 <= l <= n and 1 <= k <= n and 1 <= x <= y, "bad question")
    last = 0
    if n * q <= 2000000:
        left = k
        for i in range(l - 1, n):
            if x <= pages[i] <= y:
                left -= 1
                if not left:
                    last = i + 1
                    break
    else:
        break
if n * q > 2000000:
    while AT < len(DATA):
        e, k, x, y = ints(4, 0, 10**6)
        need(1 <= k <= n and 1 <= x <= y, "bad question")
    need(AT == q + 2, "wrong number of questions")

need(AT == len(DATA), "extra lines at the end")
