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


t = ints(1, 1, 60)[0]
size = 0
for _ in range(t):
    d, m = ints(2, 1, 20001)
    need(d <= 200, "d is at most 200")
    size += m
    kids = []
    for i in range(m):
        p = line().split()
        need(len(p) == 5, "five numbers for a node")
        f, l, r = int(p[0]), int(p[2]), int(p[3])
        need(abs(float(p[1])) <= 1000 and abs(float(p[4])) <= 1000, "limits and answers up to 1000")
        if l == -1:
            need(f == -1 and r == -1 and float(p[1]) == 0, "a leaf asks nothing")
        else:
            need(0 <= f < d and float(p[4]) == 0, "a real column and value 0")
            kids += [l, r]
    need(sorted(kids) == list(range(1, m)), "every node but the top has one parent")
    p = line().split()
    need(len(p) == d and all(abs(float(v)) <= 1000 for v in p), "d numbers up to 1000")
need(size <= 20001, "the sum of m")

need(AT == len(DATA), "extra lines at the end")
