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
pixels = numbers = 0
for _ in range(t):
    head = line().split()
    need(len(head) >= 1 and head[0] in ("E", "D", "C"), "a question is E, D or C")
    need(len(head) == (4 if head[0] == "D" else 3) and all(x.isdigit() for x in head[1:]), "the sizes of the question")
    size = [int(x) for x in head[1:]]
    need(all(1 <= x <= 200000 for x in size), "sizes are 1 to 200000")
    if head[0] == "C":
        a = ints(size[0], 0, 10 ** 12)
        b = ints(size[1], 0, 10 ** 12)
        need(sum(a) == sum(b) and 1 <= sum(a) <= 10 ** 12, "both add up to the same number of pixels")
        numbers += size[0] + size[1]
        continue
    pixels += size[0] * size[1]
    need(pixels <= 200000, "the sum of H * W is at most 200000")
    if head[0] == "E":
        for _ in range(size[0]):
            ints(size[1], 0, 1)
    else:
        runs = ints(size[2], 0, 10 ** 12)
        need(sum(runs) == size[0] * size[1], "the runs fill the mask")
        numbers += size[2]
need(numbers <= 200000, "the sum of all n and m is at most 200000")

need(AT == len(DATA), "extra lines at the end")
