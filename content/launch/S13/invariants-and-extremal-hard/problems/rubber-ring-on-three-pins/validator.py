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


n, k = ints(2, 0, 50000)
need(n >= 3 and k <= n - 3, "n must be at least 3 and k at most n - 3")
points = [tuple(ints(2, -2000, 2000)) for _ in range(n)]
need(len(set(points)) == n, "two pins are at the same place")
points.sort()
sizes = []
for loose in (False, True):
    answer = set()
    for line_up in (points, points[::-1]):
        part = []
        for p in line_up:
            while len(part) > 1:
                (ax, ay), (bx, by) = part[-2:]
                t = (bx - ax) * (p[1] - ay) - (by - ay) * (p[0] - ax)
                if t < 0 or (t == 0 and not loose):
                    part.pop()
                else:
                    break
            part.append(p)
        answer |= set(part)
    sizes.append(len(answer))
need(sizes[0] >= 3 and sizes[0] == sizes[1], "a line with three pins has all other pins on one side")

need(AT == len(DATA), "extra lines at the end")
