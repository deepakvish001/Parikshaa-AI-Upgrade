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
letters = "abcdefghijklmnopqrstuvwxyz"
for _ in range(t):
    row = line().split()
    need(len(row) == 3, "m, n and total")
    m, n, total = int(row[0]), int(row[1]), float(row[2])
    need(1 <= m <= 1000 and 0 <= n <= 1000 and 0 <= total <= 10000, "sizes in range")
    size += m * n
    row = line().split()
    need(len(row) == m and all(1 <= len(w) <= 10 and all(c in letters for c in w) for w in row), "m words of 1 to 10 letters")
    now = 0.0
    for _ in range(n):
        row = line().split()
        need(len(row) == 3 and 1 <= len(row[0]) <= 10 and all(c in letters for c in row[0]), "a word and two times")
        a, b = float(row[1]), float(row[2])
        need(now <= a <= b <= total, "times never go back and stay inside the film")
        now = b
need(size <= 1000000, "the sum of m * n is at most 1000000")

need(AT == len(DATA), "extra lines at the end")
