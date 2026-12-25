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


for c in range(3):
    p = line().split()
    need(len(p) == 2, "a card needs two entries")
    for j, w in enumerate(p):
        if c == 1 or (c == 0 and j == 1):
            need(-10**6 <= int(w) <= 10**6, "number out of range")
        else:
            need(w.isalpha() and w.islower() and len(w) <= 8, "bad word")
q, = ints(1, 1)
need(q <= 2000, "q is too large")
for _ in range(q):
    p = line().split()
    need(len(p) == 3 and p[0] in "123" and p[1] in "1234", "bad operation")
    c, op, w = int(p[0]), int(p[1]), p[2]
    if c == 2 or (c == 1 and op == 2):
        need(-10**6 <= int(w) <= 10**6, "number out of range")
    else:
        need(w.isalpha() and w.islower() and len(w) <= 8, "bad word")

need(AT == len(DATA), "extra lines at the end")
