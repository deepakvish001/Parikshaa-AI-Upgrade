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
need(q <= 2000, "q is too large")
clubs = 0
def word(s):
    return s.isalpha() and s.islower() and len(s) <= 8
for _ in range(q):
    p = line().split()
    need(p and p[0] in ("N", "J", "L", "T") and len(p) == {"N": 2, "J": 3, "L": 2, "T": 1}[p[0]], "bad operation")
    if p[0] == "N":
        need(word(p[1]), "bad club name")
        clubs += 1
        need(clubs <= 100, "too many clubs")
    elif p[0] in ("J", "L"):
        need(1 <= int(p[1]) <= clubs, "club is not open")
        if p[0] == "J":
            need(word(p[2]), "bad student")

need(AT == len(DATA), "extra lines at the end")
