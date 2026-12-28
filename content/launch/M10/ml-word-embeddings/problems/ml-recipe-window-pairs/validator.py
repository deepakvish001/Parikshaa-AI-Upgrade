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
    need(len(head) == 3, "s a w")
    s, a, w = int(head[0]), float(head[1]), int(head[2])
    need(1 <= s <= 2000 and 0.0001 <= a <= 1 and 1 <= w <= 5, "s, a or w out of range")
    text, us = [], []
    for _ in range(s):
        row = [int(x) for x in line().split()]
        need(len(row) >= 2 and row[0] == len(row) - 1, "k and then k ids")
        need(all(0 <= x <= 999 for x in row[1:]), "an id is from 0 to 999")
        u = [float(x) for x in line().split()]
        need(len(u) == row[0] and all(0 <= x < 1 for x in u), "k draws from 0 to 1")
        text += row[1:]
        us += u
    total += len(text)
    count = {}
    for x in text:
        count[x] = count.get(x, 0) + 1
    need(all(abs(u - (a * len(text) / count[x]) ** 0.5) > 1e-9 for x, u in zip(text, us)), "a draw is too close to the chance")
need(total <= 8000, "at most 8000 words")

need(AT == len(DATA), "extra lines at the end")
