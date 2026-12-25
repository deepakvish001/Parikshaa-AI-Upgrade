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


allowed = {(0, 2), (0, 3), (0, 4), (1, 3), (1, 4), (2, 0), (2, 3), (2, 4), (3, 1), (3, 4)}
q = ints(1, 1, 3000)[0]
seen = set()
for _ in range(q):
    part = line().split()
    if part[0] in ("A", "O"):
        need(len(part) == 2 and 1 <= int(part[1]) <= 10 ** 6, "bad bus number")
        need(part[1] not in seen, "bus number repeats")
        seen.add(part[1])
    else:
        need(part[0] == "M" and len(part) == 4, "bad line")
        need((int(part[1]), int(part[2])) in allowed, "pair not allowed")
        need(0 <= int(part[3]) <= 10 ** 9, "k out of range")

need(AT == len(DATA), "extra lines at the end")
