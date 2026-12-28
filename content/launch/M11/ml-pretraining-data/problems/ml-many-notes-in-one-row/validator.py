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
total = area = 0
for _ in range(t):
    n, width = ints(2, 1, 20000)
    need(width <= 512, "width is at most 512")
    rows, used = 0, width
    for _ in range(n):
        note = [int(x) for x in line().split()]
        need(len(note) >= 2 and note[0] == len(note) - 1 and note[0] <= width, "a note is its length and its words")
        need(all(0 <= x <= 50000 for x in note[1:]), "a word is from 0 to 50000")
        total += note[0]
        if used + note[0] > width:
            rows, used = rows + 1, 0
        used += note[0]
    area += rows * width * width
need(total <= 40000, "at most 40000 words")
need(area <= 10 ** 7, "R * width * width is at most 10^7")

need(AT == len(DATA), "extra lines at the end")
