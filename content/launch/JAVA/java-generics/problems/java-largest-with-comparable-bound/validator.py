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


import re
t = ints(1, 1, 2000)[0]
total = 0
for _ in range(t):
    kind, k = line().split()
    need(kind in ("N", "W", "I", "T"), "unknown kind")
    k = int(k)
    total += k
    need(k >= 0 and total <= 20000, "too many items")
    for _ in range(k):
        part = line().split()
        if kind == "N":
            need(len(part) == 1 and -10 ** 9 <= int(part[0]) <= 10 ** 9, "bad number")
        else:
            need(re.fullmatch("[a-z]{1,8}", part[0]) is not None, "bad word")
            if kind == "W":
                need(len(part) == 1, "one word a line")
            else:
                need(len(part) == 3 and 0 <= int(part[1]) <= 400 and 1 <= int(part[2]) <= 600, "bad innings")

need(AT == len(DATA), "extra lines at the end")
