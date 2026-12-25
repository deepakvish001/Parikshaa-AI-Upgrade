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


(t,) = ints(1, 1, 200)
sk = sl = sc = 0
for _ in range(t):
    k, want = ints(2, 0, 30000)
    need(1 <= k <= 1000, "k")
    sk += k
    sl += want
    for _ in range(k):
        p = line().split()
        need(p[0] in ("list", "endless", "jam"), "bad belt")
        nums = [int(v) for v in p[1:]]
        if p[0] == "endless":
            need(len(nums) == 2 and 1 <= nums[0] <= 1000 and 0 <= nums[1] <= 1000, "bad endless belt")
        else:
            need(len(nums) == nums[0] + 1 and all(1 <= v <= 1000 for v in nums[1:]), "bad list belt")
            sc += nums[0]
need(sk <= 3000 and sl <= 30000 and sc <= 30000, "too large")

need(AT == len(DATA), "extra lines at the end")
