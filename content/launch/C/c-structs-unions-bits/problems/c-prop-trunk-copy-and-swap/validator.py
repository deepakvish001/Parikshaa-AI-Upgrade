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


n, q = ints(2, 0)
need(1 <= n <= 500 and q <= 5000, "n or q out of range")

def word(s):
    need(1 <= len(s) <= 20 and s.isalpha() and s.islower(), "bad name")

def num(s, lo, hi):
    need(s.isdigit() and lo <= int(s) <= hi, "bad number")

for _ in range(n):
    p = line().split()
    need(len(p) == 5, "a trunk has a name and 4 weights")
    word(p[0])
    for x in p[1:]:
        num(x, 0, 100000)
for _ in range(q):
    p = line().split()
    need(len(p) >= 2 and p[0] in ("C", "S", "R", "W", "P"), "bad command")
    num(p[1], 1, n)
    need(len(p) == {"C": 3, "S": 3, "R": 3, "W": 4, "P": 2}[p[0]], "bad length")
    if p[0] in "CS":
        num(p[2], 1, n)
    elif p[0] == "R":
        word(p[2])
    elif p[0] == "W":
        num(p[2], 1, 4)
        num(p[3], 0, 100000)

need(AT == len(DATA), "extra lines at the end")
