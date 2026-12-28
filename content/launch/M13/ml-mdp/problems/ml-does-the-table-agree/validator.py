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
    row = line().split()
    need(len(row) == 4, "S, A, gamma and tol")
    S, A, gamma, tol = int(row[0]), int(row[1]), float(row[2]), float(row[3])
    need(1 <= S <= 80 and 1 <= A <= 6 and 0 <= gamma <= 0.99 and 0.001 <= tol <= 10, "sizes, gamma and tol in range")
    total += S * A * S
    plan = ints(S, 0, A - 1)
    V = [float(x) for x in line().split()]
    need(len(V) == S and all(abs(x) <= 10000 for x in V), "S worths up to 10000")
    look = []
    for s in range(S):
        for a in range(A):
            p = [float(x) for x in line().split()]
            need(len(p) == S and min(p) >= 0 and abs(sum(p) - 1) < 1e-7, "S chances that add up to 1")
            if a == plan[s]:
                look.append(gamma * sum(x * v for x, v in zip(p, V)))
    worst = max(abs(look[s] + ints(A, -20, 20)[plan[s]] - V[s]) for s in range(S))
    need(abs(worst - tol) > 0.000001, "the largest gap must not touch tol")
need(total <= 40000, "the sum of S * A * S is at most 40000")

need(AT == len(DATA), "extra lines at the end")
