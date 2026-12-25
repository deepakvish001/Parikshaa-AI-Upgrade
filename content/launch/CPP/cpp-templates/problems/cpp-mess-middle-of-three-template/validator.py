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


q, = ints(1, 1)
need(q <= 2000, "q is too large")
for _ in range(q):
    p = line().split()
    need(len(p) > 0 and p[0] in ("i", "w", "t"), "bad kind")
    k, v = p[0], p[1:]
    need(len(v) == (6 if k == "t" else 3), "wrong number of values")
    if k == "w":
        need(all(w.isalpha() and w.islower() and len(w) <= 10 for w in v), "bad word")
    elif k == "i":
        need(all(-10**9 <= int(x) <= 10**9 for x in v), "integer out of range")
    else:
        need(all(0 <= int(v[j]) <= (23 if j % 2 == 0 else 59) for j in range(6)), "bad time")

need(AT == len(DATA), "extra lines at the end")
