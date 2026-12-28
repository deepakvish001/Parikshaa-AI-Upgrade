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
    B, animals = ints(2, 1, 1000)
    need(animals <= 20, "at most 20 animals")
    total += B * (1 + animals)
    row = [float(x) for x in line().split()]
    need(len(row) == 2 and 0 <= row[0] <= 1 and 0.1 <= row[1] <= 10, "gamma and kappa")
    for _ in range(B):
        w = line().split()
        need(len(w) == 5 * animals + 6 and all(-100 <= float(x) <= 100 for x in w), "a turn's line")
        can, nxt = w[animals + 1:2 * animals + 1], w[-animals:]
        act, flag = int(w[2 * animals + 1]), w[2 * animals + 3]
        need(set(can) | set(nxt) <= {"0", "1"} and flag in ("0", "1", "2"), "masks and flag")
        need(0 <= act < animals and can[act] == "1", "the moved animal was free")
        need(flag == "1" or "1" in nxt, "somebody can move next")
need(total <= 20000, "too many numbers")

need(AT == len(DATA), "extra lines at the end")
