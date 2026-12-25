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


base, m, q = ints(3, 0)
need(1 <= base <= 1000 and m <= 20 and 1 <= q <= 2000, "base, m or q is out of range")
def word(w):
    need(w.isalpha() and w.islower() and len(w) <= 12, "bad name")
def val(v):
    need(v == "none" or (v.isdigit() and int(v) <= 10**6), "bad value")
seen = set()
for _ in range(m):
    p = line().split()
    need(len(p) == 3 and p[0] in ("h", "b"), "bad field")
    word(p[1])
    val(p[2])
    need(p[1] not in seen, "a name twice")
    seen.add(p[1])
for _ in range(q):
    p = line().split()
    need(len(p) >= 2 and p[0] in ("get", "set", "head", "del", "has"), "bad operation")
    word(p[1])
    if p[0] in ("set", "head"):
        need(len(p) == 3, "bad operation")
        val(p[2])
    else:
        need(len(p) == 2, "bad operation")

need(AT == len(DATA), "extra lines at the end")
