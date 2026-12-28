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
    h, w, c, s = ints(4, 0, 150)
    need(h >= 1 and w >= 1 and c in (1, 3) and s <= 8, "a photo of at least one pixel, C 1 or 3, at most 8 steps")
    total += h * w * c
    for _ in range(h):
        ints(w * c, 0, 255)
    pads = 0
    for _ in range(s):
        word = line().split()
        nums = [int(x) for x in word[1:]]
        need([str(x) for x in nums] == word[1:], "plain integers in a step")
        if word[0] == "crop":
            need(len(nums) == 4, "crop has 4 numbers")
            top, left, bh, bw = nums
            need(top >= 0 and left >= 0 and bh >= 1 and bw >= 1 and top + bh <= h and left + bw <= w, "the box fits")
            h, w = bh, bw
        elif word[0] == "mirror":
            need(not nums, "mirror has no number")
        elif word[0] == "turn":
            need(len(nums) == 1 and -9 <= nums[0] <= 9, "turn has k from -9 to 9")
            if nums[0] % 2:
                h, w = w, h
        else:
            need(word[0] == "pad" and len(nums) == 2 and 0 <= nums[0] <= 5 and 0 <= nums[1] <= 255, "a known step")
            pads += nums[0]
            h, w = h + 2 * nums[0], w + 2 * nums[0]
    need(pads <= 10, "all p of a case add up to at most 10")
need(total <= 60000, "the sum of H * W * C is at most 60000")

need(AT == len(DATA), "extra lines at the end")
