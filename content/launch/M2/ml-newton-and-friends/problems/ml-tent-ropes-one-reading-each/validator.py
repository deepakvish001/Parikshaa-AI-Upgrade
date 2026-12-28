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
    head = line().split()
    need(len(head) == 3, "d, steps and tol")
    d, steps, tol = int(head[0]), int(head[1]), float(head[2])
    need(1 <= d <= 200 and 1 <= steps <= 80 and 1e-6 <= tol <= 1, "d, steps and tol in range")
    total += d * d
    M = [ints(d, -9999, 9999) for _ in range(d)]
    need(all(M[i][j] == M[j][i] for i in range(d) for j in range(i)), "A is symmetric")
    for _ in range(3):
        ints(d, -99, 99)
need(total <= 60000, "the sum of d * d is at most 60000")

need(AT == len(DATA), "extra lines at the end")
