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


n, q = ints(2, 1, 200)
need(n <= 100, "n")
def token(v):
    if v[0] == "@":
        need(0 <= int(v[1:]) < n, "ref")
    elif v[0] == "n" and v != "nan" and v != "neg0":
        float(v[1:])
    else:
        need(v[0] == "s" or v in ("t", "f", "z", "u", "x", "nan", "inf", "neg0"), "value")
for _ in range(n):
    p = line().split()
    if p[0] == "w":
        need(len(p) == 1, "w")
    elif p[0] == "j":
        need(len(p) == 2, "j")
        token(p[1])
    else:
        k = int(p[1])
        need(p[0] in ("o", "a") and 0 <= k <= 12, "head")
        need(len(p) == 2 + (k if p[0] == "a" else 2 * k), "length")
        if p[0] == "o":
            need(len(set(p[2::2])) == k and all(x[0].isalpha() for x in p[2::2]), "keys")
        for v in (p[2:] if p[0] == "a" else p[3::2]):
            token(v)
roots = line().split()
need(len(roots) == q, "roots")
for v in roots:
    token(v)

need(AT == len(DATA), "extra lines at the end")
