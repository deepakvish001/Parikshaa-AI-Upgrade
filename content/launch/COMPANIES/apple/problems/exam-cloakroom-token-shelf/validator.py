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


size, q = ints(2, 1, 25000)
need(size <= 20000, "too many shelves")
last = 0
for _ in range(q):
    words = line().split()
    need(len(words) >= 2 and words[0] in ("PUT", "GET", "TAKE", "COUNT"), "bad command")
    need(len(words) == {"PUT": 5, "GET": 3, "TAKE": 3, "COUNT": 2}[words[0]], "wrong number of values")
    need(all(w.isdigit() for w in words[1:]), "values must be integers")
    v = [int(w) for w in words[1:]]
    need(last <= v[0] <= 10**9, "bad time")
    last = v[0]
    if len(v) > 1:
        need(1 <= v[1] <= 10**6, "bad token")
    if words[0] == "PUT":
        need(1 <= v[2] <= 10**6 and 1 <= v[3] <= 10**9, "bad bag or d")

need(AT == len(DATA), "extra lines at the end")
