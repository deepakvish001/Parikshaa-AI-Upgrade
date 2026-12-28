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
for _ in range(t):
    parts = line().split(" ")
    need(len(parts) == 4 and parts[0].isdigit() and int(parts[0]) <= 40, "K, d, truth and tol")
    k, d, truth, tol = int(parts[0]), float(parts[1]), float(parts[2]), float(parts[3])
    need(-5 <= d <= 5 and abs(truth) <= 1e6 and 0.00001 <= tol <= 1000, "d, truth or tol out of range")
    row = [float(w) for w in line().split(" ")]
    need(len(row) == k + 1 and all(abs(v) <= 1e6 for v in row), "K+1 numbers from -1000000 to 1000000")
    total, weight = 0.0, 1.0
    for j in range(k + 1):
        if j:
            weight *= d / j
        total += row[j] * weight
        need(abs(abs(total - truth) - tol) >= 1e-6, "a guess is too near the edge of tol")

need(AT == len(DATA), "extra lines at the end")
