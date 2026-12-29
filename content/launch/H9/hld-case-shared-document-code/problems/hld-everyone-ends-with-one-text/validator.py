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
q = ints(1, 1, 501)[0]
w = line().split(" ")
need(len(w) == 2 and w[0] in ("1", "2", "3", "4", "5"), "the phones and the text")
need(re.fullmatch("-|[a-z]{1,200}", w[1]) is not None, "a wrong text at the start")
count = int(w[0])
for _ in range(q - 1):
    w = line().split(" ")
    need(len(w) == {"ins": 4, "del": 3, "up": 2, "down": 3}.get(w[0], 0), "a wrong command")
    need(all(re.fullmatch("0|[1-9][0-9]{0,4}", x) for x in w[1:3]), "a wrong number")
    need(1 <= int(w[1]) <= count, "no such phone")
    if w[0] == "down":
        need(1 <= int(w[2]) <= 500, "k out of range")
    if w[0] in ("ins", "del"):
        need(int(w[2]) <= 10000, "pos out of range")
    if w[0] == "ins":
        need(re.fullmatch("[a-z]{1,10}", w[3]) is not None, "a wrong text")

need(AT == len(DATA), "extra lines at the end")
