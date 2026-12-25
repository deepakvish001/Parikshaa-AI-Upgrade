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


n, = ints(1, 1, 1000)
for _ in range(n):
    p = line().split(" ")
    need(len(p) == 6, "six values a line")
    need(p[0].isdigit() and 1 <= int(p[0]) <= 2000000000, "bad roll")
    need(len(p[1]) == 1 and p[1].isupper(), "bad house")
    need(p[2].isalpha() and len(p[2]) <= 15, "bad name")
    need(p[3].lstrip("-").isdigit() and abs(int(p[3])) <= 10**18, "bad fund")
    need(p[4].isdigit() and int(p[4]) <= 4294967295, "bad locker")
    w = p[5].split(".")
    need(len(w) <= 2 and all(x.isdigit() for x in w), "bad km")
    need((len(w) == 1 or len(w[1]) <= 6) and float(p[5]) <= 1e9, "km out of range")

need(AT == len(DATA), "extra lines at the end")
