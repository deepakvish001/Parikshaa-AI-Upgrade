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


n, q = ints(2, 1)
need(n <= 1000 and q <= 2000, "n or q is too large")
ints(n, 0, 1000000000)
total = 0
for _ in range(q):
    p = line().split()
    i, k = int(p[0]), int(p[1])
    need(1 <= i <= n and k >= 1, "bad chain")
    total += k
    at = 2
    for _ in range(k):
        op = p[at]
        need(op in ("d", "w", "t", "r"), "bad operation")
        if op in ("t", "r"):
            need(1 <= int(p[at + 1]) <= n, "bad account")
        if op != "r":
            need(1 <= int(p[at + (2 if op == "t" else 1)]) <= 1000000000, "bad amount")
        at += 3 if op == "t" else 2
    need(at == len(p), "extra words")
need(total <= 10000, "too many operations")

need(AT == len(DATA), "extra lines at the end")
