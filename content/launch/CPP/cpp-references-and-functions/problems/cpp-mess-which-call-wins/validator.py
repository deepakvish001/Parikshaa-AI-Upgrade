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
need(q <= 3000, "q is too large")
low = "abcdefghijklmnopqrstuvwxyz"
for _ in range(q):
    t = line().split()
    need(len(t) >= 2 and t[0].isdigit() and 1 <= int(t[0]) <= 11, "bad request")
    k = int(t[0])
    need(len(t) == (3 if k in (9, 11) else 2), "wrong number of values")
    if k in (5, 6):
        need(len(t[1]) == 1 and t[1] in "ABCDEFGHIJKLMNOPQRSTUVWXY", "bad letter")
    elif k in (8, 9):
        need(1 <= len(t[1]) <= 10 and all(ch in low for ch in t[1]), "bad word")
        need(k == 8 or (t[2].isdigit() and 1 <= int(t[2]) <= 100), "bad plates")
    else:
        need(all(x.isdigit() and int(x) <= 1000 for x in t[1:]), "bad number")

need(AT == len(DATA), "extra lines at the end")
