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


import numpy as np

t = ints(1, 1, 60)[0]
size, tunes = 0, 0
for _ in range(t):
    n, k = ints(2, 1, 200)
    need(k <= min(n, 10), "k is at most n and at most 10")
    size += n * n
    tunes += k
    S = []
    for _ in range(n):
        S.append([float(v) for v in line().split()])
        need(len(S[-1]) == n and all(-1000 <= v <= 1000 for v in S[-1]), "n numbers from -1000 to 1000")
    need(all(S[i][j] == S[j][i] for i in range(n) for j in range(i)), "S is symmetric")
    lam = np.sort(np.abs(np.linalg.eigvalsh(np.array(S))))[::-1]
    need(lam[k - 1] > 0 and lam[k - 1] >= 0.0005 * lam[0], "a number asked for is too small beside the first")
    need(all(lam[i + 1] <= 0.9 * lam[i] for i in range(min(k, n - 1))), "two numbers are too close in size")
need(size <= 40000 and tunes <= 150, "a sum is too large")

need(AT == len(DATA), "extra lines at the end")
