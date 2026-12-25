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


(t,) = ints(1, 1, 500)
total = 0
W = ["add", "later", "limit", "fail", "reject"]
R = ["give", "later", "again", "reject"]

def num(x):
    need(x.isdigit() and 0 <= int(x) <= 1000, "bad number")

for _ in range(t):
    p = line().split(" ")
    need(len(p) == 3 and p[0] in ("ok", "bad"), "bad parcel line")
    num(p[1])
    need(p[2].isdigit(), "bad k")
    k = int(p[2])
    total += k
    need(total <= 3000, "too many counters")
    for _ in range(k):
        p = line().split(" ")
        if p[0] == "B":
            need(len(p) == 5 and p[1] in W and p[3] in R, "bad both")
            num(p[2])
            num(p[4])
        else:
            need(len(p) == 3 and p[0] in ("W", "R") and p[1] in (W if p[0] == "W" else R), "bad step")
            num(p[2])

need(AT == len(DATA), "extra lines at the end")
