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


n, target = ints(2, -10**7, 10**7)
need(1 <= n <= 5000, "n out of range")
val = [0] + ints(n, -1000, 1000)
parent = [0] * (n + 1)
total = [0] * (n + 1)
depth = [0] * (n + 1)
total[1], depth[1] = val[1], 1
used = 0
for i in range(1, n + 1):
    a, b = ints(2, 0, n)
    need(i == 1 or parent[i] > 0, f"post {i} has no parent")
    for c in (a, b):
        if c:
            need(c > i, "a child has a larger number than its parent")
            need(parent[c] == 0, "two parents")
            parent[c] = i
            total[c] = total[i] + val[c]
            depth[c] = depth[i] + 1
    if not a and not b and total[i] == target:
        used += depth[i]
need(used <= 100000, "the output is too long")

need(AT == len(DATA), "extra lines at the end")
