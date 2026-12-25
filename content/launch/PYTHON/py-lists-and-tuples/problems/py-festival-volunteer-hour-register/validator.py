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
need(n <= 200 and q <= 100, "n or q is too large")
def word(t):
    need(1 <= len(t) <= 8 and t.isalpha() and t.islower(), "bad word")
def number(t, hi):
    need(t.isdigit() and int(t) <= hi, "bad number")
for _ in range(n):
    w = line().split()
    need(len(w) == 3, "bad record")
    word(w[0])
    word(w[1])
    number(w[2], 1000)
for _ in range(q):
    w = line().split()
    need(len(w) == 2, "bad correction")
    word(w[0])
    number(w[1], 100)

need(AT == len(DATA), "extra lines at the end")
