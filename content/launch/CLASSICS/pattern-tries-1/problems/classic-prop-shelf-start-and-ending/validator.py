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


n, q = line().split()
n, q = int(n), int(q)
need(1 <= n <= 5000 and 1 <= q <= 20000, "n or q out of range")


def word(w):
    need(1 <= len(w) <= 10 and all("a" <= c <= "z" for c in w), "a word must be 1 to 10 lowercase letters")


for _ in range(n):
    word(line())
for _ in range(q):
    parts = line().split()
    need(len(parts) == 2, "a query has two words")
    for p in parts:
        word(p)

need(AT == len(DATA), "extra lines at the end")
