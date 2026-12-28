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
    need(len(head) == 6 and head[0] in ("cut", "join"), "op H W C ph pw")
    need(all(x.isdigit() for x in head[1:]), "five whole numbers")
    H, W, C, ph, pw = map(int, head[1:])
    need(1 <= H <= 400 and 1 <= W <= 400 and 1 <= C <= 8, "sizes out of range")
    need(1 <= ph <= H and 1 <= pw <= W and H % ph == 0 and W % pw == 0, "tiles must fit the photo")
    total += H * W * C
    need(total <= 160000, "too many numbers in all")
    ints(H * W * C, 0, 255)

need(AT == len(DATA), "extra lines at the end")
