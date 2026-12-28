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
    need(len(head) == 3, "n, mean and sd")
    n, mean, sd = int(head[0]), float(head[1]), float(head[2])
    need(1 <= n <= 20000 and -1000 <= mean <= 1000 and 0.1 <= sd <= 100, "n, mean or sd out of range")
    total += n
    for _ in range(2):
        row = line().split()
        need(len(row) == n and all(abs(float(x) - mean) <= 30 * sd + 1e-9 for x in row), "n marks within 30 sd")
        need(all(len(x.partition(".")[2]) <= 2 for x in row), "at most 2 decimals")
need(total <= 20000, "the sum of n is at most 20000")

need(AT == len(DATA), "extra lines at the end")
