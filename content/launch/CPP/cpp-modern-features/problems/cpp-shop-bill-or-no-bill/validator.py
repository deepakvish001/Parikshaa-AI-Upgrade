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
need(n <= 1000 and q <= 2000, "n or q is too large")
seen = set()
for _ in range(n):
    p = line().split()
    need(len(p) == 2 and 1 <= len(p[0]) <= 8 and p[0].isalnum() and p[0] == p[0].lower() and p[0] not in seen, "bad item")
    seen.add(p[0])
    need(-1000 <= int(p[1]) <= 1000, "bad price")
total = 0
for _ in range(q):
    p = line().split()
    k = int(p[0])
    need(0 <= k <= 1000 and len(p) == k + 1, "bad basket")
    total += k
    for w in p[1:]:
        need(1 <= len(w) <= 8 and w.isalnum() and w == w.lower(), "bad name")
need(total <= 20000, "too many names")

need(AT == len(DATA), "extra lines at the end")
