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
    need(len(head) == 5, "five numbers start a case")
    n = int(head[0])
    s0, c0, lr, q = map(float, head[1:])
    need(1 <= n <= 16 and 0.001 <= lr <= 0.1, "n from 1 to 16, lr from 0.001 to 0.1")
    need(abs(s0) <= 10 and abs(c0) <= 10 and abs(q) <= 3, "a start or q is out of range")
    total += 2 ** n
    for top in (3, 20):
        row = [float(z) for z in line().split()]
        need(len(row) == n and all(abs(z) <= top for z in row), "n numbers up to %d" % top)
need(total <= 70000, "the sum of 2^n is at most 70000")

need(AT == len(DATA), "extra lines at the end")
