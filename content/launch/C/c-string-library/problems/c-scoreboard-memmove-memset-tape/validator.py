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
need(n <= 100000 and q <= 1000, "n or q is too large")
ints(n, -1000, 1000)
for _ in range(q):
    parts = line().split()
    need(len(parts) >= 2 and parts[0] in ("I", "D", "C", "P"), "bad operation")
    nums = [int(x) for x in parts[1:]]
    if parts[0] == "P":
        need(len(nums) == 1 and 0 <= nums[0] < n, "bad P")
    elif parts[0] == "C":
        need(len(nums) == 3, "bad C")
        a, b, c = nums
        need(min(a, b, c) >= 0 and a + c <= n and b + c <= n, "C out of range")
    else:
        need(len(nums) == 3, "bad I or D")
        p, k, v = nums
        need(0 <= p < n and 0 <= k <= 1000000000 and -1000 <= v <= 1000, "I or D out of range")

need(AT == len(DATA), "extra lines at the end")
