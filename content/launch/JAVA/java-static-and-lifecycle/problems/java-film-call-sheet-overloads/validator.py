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


q = ints(1, 1, 2000)[0]
total = 0
rng_of = {"byte": 7, "short": 15, "int": 31, "integer": 31, "long": 63, "biglong": 63}
for _ in range(q):
    p = line().split()
    if p[0] in rng_of:
        b = rng_of[p[0]]
        need(len(p) == 2 and -2**b <= int(p[1]) < 2**b, "range")
    elif p[0] in ("char", "bigchar"):
        need(len(p) == 2 and len(p[1]) == 1 and "a" <= p[1] <= "z", "char")
    elif p[0] == "text":
        need(len(p) == 2 and 1 <= len(p[1]) <= 8 and p[1].isalpha() and p[1].islower(), "word")
    else:
        need(p[0] in ("list", "array"), "kind")
        k = int(p[1])
        need(len(p) == 2 + k and (p[0] == "array" or k <= 4), "k")
        need(all(-2**31 <= int(x) < 2**31 for x in p[2:]), "a")
        total += k
need(total <= 60000, "total")

need(AT == len(DATA), "extra lines at the end")
