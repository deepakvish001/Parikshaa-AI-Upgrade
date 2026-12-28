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


t = ints(1, 1, 40)[0]
total = 0
for _ in range(t):
    row = line().split()
    need(len(row) == 7, "V B K D eps tau T")
    many, photos, centres, width, rounds = [int(row[i]) for i in (0, 1, 2, 3, 6)]
    need(2 <= many <= 6 and 1 <= photos <= 800 and 1 <= centres <= 800 and 1 <= width <= 32 and 1 <= rounds <= 20, "a size is out of range")
    need(0.001 <= float(row[4]) <= 2 and 0.001 <= float(row[5]) <= 2, "eps or tau is out of range")
    total += many * photos * centres
    for _ in range(many * photos + centres):
        vec = [float(v) for v in line().split()]
        need(len(vec) == width and max(map(abs, vec)) <= 9 and sum(v * v for v in vec) >= 0.01, "a vector of D numbers, not too short")
need(total <= 1500000, "the sum of V * B * K is at most 1500000")

need(AT == len(DATA), "extra lines at the end")
