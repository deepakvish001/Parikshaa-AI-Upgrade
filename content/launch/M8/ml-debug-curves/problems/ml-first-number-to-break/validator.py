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
total = 0
for _ in range(t):
    m, K = ints(2, 1, 1000)
    need(2 <= K <= 8, "K is from 2 to 8")
    total += m
    for _ in range(m):
        row = line().split()
        need(len(row) == K + 2, "K scores, u and a class")
        need(all(abs(float(v)) <= 1000 for v in row[:-1]), "a score or u is out of range")
        need(row[-1].isdigit() and int(row[-1]) < K, "a class from 0 to K - 1")
need(total <= 3000, "at most 3000 packets")

need(AT == len(DATA), "extra lines at the end")
