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
need(q <= 60000, "q is too large")
made = 0
for _ in range(q):
    p = line().split()
    need(p and p[0] in ("1", "2", "3"), "bad request")
    if p[0] == "3":
        need(len(p) == 2 and 1 <= int(p[1]) <= made, "no such sale")
        continue
    if p[0] == "1":
        need(len(p) == 4, "wrong length")
        need(1 <= len(p[1]) <= 6 and all(33 <= ord(c) <= 126 for c in p[1]), "bad item text")
        need(abs(int(p[2])) <= 1000000 and abs(int(p[3])) <= 1000000, "too large")
        if p[1].isalpha() and 1 <= int(p[2]) <= 100 and 1 <= int(p[3]) <= 100000:
            made += 1
    else:
        need(len(p) == 3, "wrong length")
        need(1 <= int(p[1]) <= made and abs(int(p[2])) <= 1000000, "bad copy")
        if 1 <= int(p[2]) <= 100:
            made += 1

need(AT == len(DATA), "extra lines at the end")
