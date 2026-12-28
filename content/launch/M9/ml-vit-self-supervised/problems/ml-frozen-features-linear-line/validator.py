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


t = ints(1, 1, 12)[0]
total = 0
for _ in range(t):
    n, m, D, K = ints(4, 1, 2000)
    need(2 <= K <= 8 and K <= n and m <= 1000 and D <= 32, "sizes out of range")
    total += (n + m) * D
    need(total <= 70000, "too many numbers in all")

    def rows(count):
        for _ in range(count):
            row = line().split()
            need(len(row) == D and all(-1e6 <= float(x) <= 1e6 for x in row), "D features in range")

    rows(n)
    need(len(set(ints(n, 0, K - 1))) == K, "every class must appear in the labels")
    rows(m)

need(AT == len(DATA), "extra lines at the end")
