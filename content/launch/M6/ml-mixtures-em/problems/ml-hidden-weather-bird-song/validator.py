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


def chances(k):
    row = line().split()
    need(len(row) == k, "a row has the wrong length")
    v = [float(x) for x in row]
    need(all(0 <= x <= 1 for x in v) and abs(sum(v) - 1) < 1e-9, "a row of chances adds up to 1")
    need(all(abs(x * 10000 - round(x * 10000)) < 1e-6 for x in v), "at most 4 decimals")


t = ints(1, 1, 40)[0]
total = 0
for _ in range(t):
    K, S, M, n = ints(4, 1, 20000)
    need(K <= 4 and S <= 6 and M <= 6, "K, S or M is too large")
    total += n
    for _ in range(K):
        for _ in range(1 + S):
            chances(S)
        for _ in range(S):
            chances(M)
    ints(n, -1, M - 1)
need(total <= 20000, "the sum of n is at most 20000")

need(AT == len(DATA), "extra lines at the end")
