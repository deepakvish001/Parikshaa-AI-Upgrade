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
work = 0
for _ in range(t):
    n, sweeps = ints(2, 1, 60)
    need(n >= 2 and sweeps <= 10, "n is at least 2 and sweeps at most 10")
    work += n * n * sweeps
    S = []
    for _ in range(n):
        S.append([float(v) for v in line().split()])
        need(len(S[-1]) == n and all(-100 <= v <= 100 for v in S[-1]), "n numbers from -100 to 100")
    need(all(S[i][j] == S[j][i] for i in range(n) for j in range(i)), "S is symmetric")
need(work <= 36000, "the sum of n times n times sweeps is at most 36000")

need(AT == len(DATA), "extra lines at the end")
