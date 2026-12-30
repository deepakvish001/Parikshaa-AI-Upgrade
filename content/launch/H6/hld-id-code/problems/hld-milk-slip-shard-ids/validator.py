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
s = ints(3, 1, 256)
need(s[1] <= 8 and s[2] <= 10 and s[0] <= 2 ** s[1], "settings out of range")
T = 2 * 10**9
for _ in range(q - 1):
    w = line().split(" ")
    need(all(x.isdigit() for x in w[1:5]), "whole numbers only")
    if w[0] == "slip":
        need(len(w) == 3 and int(w[1]) <= T and int(w[2]) <= 10**6, "slip, a time and a farmer")
    elif w[0] == "read":
        need(len(w) == 2 and int(w[1]) < 2**63, "read and an id")
    else:
        need(w[0] == "page" and len(w) == 6, "page and five values")
        need(int(w[1]) < s[0] and int(w[2]) <= int(w[3]) <= T and 1 <= int(w[4]) <= 100, "page out of range")
        need(w[5] == "-" or (w[5].isdigit() and int(w[5]) < 2**63), "after is an id or -")

need(AT == len(DATA), "extra lines at the end")
