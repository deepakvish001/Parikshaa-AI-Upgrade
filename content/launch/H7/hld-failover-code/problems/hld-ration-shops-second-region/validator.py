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


q = ints(1, 2, 3001)[0]
s = ints(4, 1, 10000)
need(s[0] <= 5000, "slow is at most 5000")
last = -1
for _ in range(q - 1):
    w = line().split(" ")
    need(len(w) == 3 and w[0].isdigit() and last < int(w[0]) <= 10**6, "a time that grows")
    last = int(w[0])
    need(all(x == "x" or (x.isdigit() and 1 <= int(x) <= 9999) for x in w[1:]), "milliseconds or x")

need(AT == len(DATA), "extra lines at the end")
