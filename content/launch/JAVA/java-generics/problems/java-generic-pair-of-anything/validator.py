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
need(n <= 1000 and q <= 2000, "n or q is too large")
word = lambda x: x.isalpha() and x.islower() and len(x) <= 10
for _ in range(n):
    p = line().split()
    need(len(p) == 2 and word(p[0]) and abs(int(p[1])) <= 1000000, "bad record")
for _ in range(q):
    p = line().split()
    need(p[0] in ("show", "flip", "same", "mix", "tag", "set"), "bad command")
    need(len(p) == (2 if p[0] in ("show", "flip") else 3) and 1 <= int(p[1]) <= n, "bad command")
    if p[0] in ("same", "mix"):
        need(1 <= int(p[2]) <= n, "bad record number")
    elif p[0] == "tag":
        need(word(p[2]), "bad word")
    elif p[0] == "set":
        need(abs(int(p[2])) <= 1000000, "bad count")

need(AT == len(DATA), "extra lines at the end")
