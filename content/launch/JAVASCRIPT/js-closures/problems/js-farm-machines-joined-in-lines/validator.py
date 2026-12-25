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
need(n <= 100 and q <= 300, "n or q is too large")
for _ in range(n):
    op, v = line().split()
    need(op in ("add", "mul", "sub", "cap", "div") and 1 <= int(v) <= 1000, "bad machine")
size = [1] * n
for _ in range(q):
    row = line().split()
    need(row[0] in ("P", "C"), "bad letter")
    nums = [int(x) for x in row[1:]]
    k = nums[0]
    need(0 <= k <= 50 and len(nums) >= k + 2, "bad k")
    parts = nums[1:k + 1]
    need(all(0 <= p < len(size) for p in parts), "no such machine")
    total = sum(size[p] for p in parts)
    need(total <= 1000, "a line is too long")
    size.append(total)
    t = nums[k + 1]
    need(1 <= t <= 10 and len(nums) == k + 2 + t, "bad t")
    need(all(0 <= x <= 10000 for x in nums[k + 2:]), "bad input number")

need(AT == len(DATA), "extra lines at the end")
