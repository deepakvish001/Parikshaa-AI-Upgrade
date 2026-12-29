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


q = ints(1, 2, 2001)[0]
s = ints(3, 0, 2 * 10**12)
need(1 <= s[1] <= 10 and 1 <= s[2] <= 12, "bits out of range")
last, used = s[0], {}
for _ in range(q - 1):
    w = line().split(" ")
    need(all(x.isdigit() for x in w[1:]), "whole numbers only")
    if w[0] == "make":
        need(len(w) == 3, "make, a time and a machine")
        t, m = int(w[1]), int(w[2])
        need(last <= t <= 2 * 10**12 and m < 2 ** s[1], "time or machine out of range")
        last = t
        used[(t, m)] = used.get((t, m), 0) + 1
        need(used[(t, m)] <= 2 ** s[2], "the sequence runs out")
    elif w[0] == "read":
        need(len(w) == 2 and int(w[1]) < 2**63, "read and an id")
    else:
        need(w[0] == "since" and len(w) == 2 and s[0] <= int(w[1]) <= 2 * 10**12, "since and a time")

need(AT == len(DATA), "extra lines at the end")
