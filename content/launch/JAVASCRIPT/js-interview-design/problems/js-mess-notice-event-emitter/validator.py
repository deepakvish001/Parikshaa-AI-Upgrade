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


s, q = ints(2, 1)
need(s <= 8 and q <= 500, "s or q is too large")


def small(w):
    return 1 <= len(w) <= 6 and w.isalpha() and w.islower()


for _ in range(s):
    p = line().split(" ")
    need(0 <= int(p[0]) <= 3 and len(p) == 1 + 3 * int(p[0]), "bad script")
    for j in range(int(p[0])):
        op, e, x = p[1 + 3 * j:4 + 3 * j]
        need(op in ("on", "once", "off", "emit") and 1 <= int(e) <= 3, "bad action")
        need(small(x) if op == "emit" else 1 <= int(x) <= s, "bad action target")
for _ in range(q):
    p = line().split(" ")
    need(len(p) == 4 and p[0] in ("on", "once", "off", "emit"), "bad line")
    need(1 <= int(p[1]) <= 2 and 1 <= int(p[2]) <= 3, "bad board or event")
    need(small(p[3]) if p[0] == "emit" else 1 <= int(p[3]) <= s, "bad target")

need(AT == len(DATA), "extra lines at the end")
