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
need(n <= 50 and q <= 2000, "n or q is too large")
for _ in range(n):
    w = line().split()
    need(len(w) == 3 and w[0] in ("K", "P") and w[1].isalpha() and w[2].isdigit() and int(w[2]) <= 1000, "bad kiosk")
made = 0
names = ("sell", "refund", "report")
def num(s, hi):
    need(s.isdigit() and 1 <= int(s) <= hi, "number out of range")
    return int(s)
for _ in range(q):
    w = line().split()
    need(len(w) >= 3, "bad operation")
    if w[0] == "take":
        need(len(w) == 3 and w[2] in names, "bad take")
        num(w[1], n)
        made += 1
    elif w[0] == "press":
        need(len(w) == 3, "bad press")
        num(w[1], made)
        num(w[2], 1000)
    elif w[0] == "borrow":
        need(len(w) == 4, "bad borrow")
        num(w[1], made)
        num(w[2], n)
        num(w[3], 1000)
    elif w[0] == "direct":
        need(len(w) == 4 and w[2] in names, "bad direct")
        num(w[1], n)
        num(w[3], 1000)
    else:
        need(w[0] == "each", "bad operation")
        num(w[1], n)
        need(len(w) == 3 + num(w[2], 5), "bad each")
        for x in w[3:]:
            num(x, 1000)

need(AT == len(DATA), "extra lines at the end")
