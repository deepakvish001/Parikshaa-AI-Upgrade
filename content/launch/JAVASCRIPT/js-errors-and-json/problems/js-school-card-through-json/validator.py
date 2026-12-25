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


t, = ints(1, 1, 200)
for c in range(t):
    k, = ints(1, 0, 20)
    seen = set()
    for i in range(k):
        a = line().split(" ")
        need(len(a) >= 2 and a[0].isalpha() and len(a[0]) <= 12 and a[0] not in seen, "bad key")
        seen.add(a[0])
        if a[1] in ("num", "str", "bool"):
            need(len(a) == 3 and len(a[2]) <= 12, "bad value")
        elif a[1] == "list":
            need(len(a) >= 3 and 0 <= int(a[2]) <= 10 and len(a) == 3 + int(a[2]), "bad list")
        else:
            need(len(a) == 2 and a[1] in ("null", "nan", "inf", "undef", "fn"), "bad type")

need(AT == len(DATA), "extra lines at the end")
