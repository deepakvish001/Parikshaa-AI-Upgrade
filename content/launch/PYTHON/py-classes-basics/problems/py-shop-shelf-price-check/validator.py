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


k, q = ints(2, 1)
need(k <= 100 and q <= 5000, "k or q is too large")
size = {"new": 4, "price": 3, "stock": 3, "sell": 3, "value": 3, "show": 2}
for _ in range(q):
    p = line().split()
    need(p and p[0] in size and len(p) == size[p[0]], "bad command")
    nums = [int(t) for t in p[1:]]
    need(1 <= nums[0] <= k, "place out of range")
    need(all(-100000 <= t <= 100000 for t in nums[1:]), "number out of range")
    need(p[0] != "sell" or nums[1] >= 0, "negative sale")

need(AT == len(DATA), "extra lines at the end")
