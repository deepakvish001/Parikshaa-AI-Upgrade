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


t = ints(1, 1, 50)[0]
walls = weights = 0
for _ in range(t):
    C, H, W, L = ints(4, 1, 40)
    need(C <= 32 and L <= 24, "C and L in their limits")
    sizes = ints(2 * L, 1, 32)
    need(all(k in (1, 3, 5) for k in sizes[1::2]), "k is 1, 3 or 5")
    m = max(abs(v) for _ in range(C * H) for v in ints(W, -9, 9))
    m, back, have = max(m, 1), 1, C
    for G, k in zip(sizes[::2], sizes[1::2]):
        into, out_of = [0] * G, [0] * have
        for o in range(G):
            for c in range(have):
                for _ in range(k):
                    total = sum(abs(v) for v in ints(k, -9, 9))
                    into[o] += total
                    out_of[c] += total
        weights += G * have * k * k
        m *= max(1, max(into))
        back *= 1 + max(out_of)
        have += G
    last = max(abs(v) for _ in range(have * H) for v in ints(W, -9, 9))
    walls += have * H * W
    need(m * back * last * H * W < 10 ** 15, "the results stay below 10^15")
need(walls <= 40000 and weights <= 40000, "the sums of the sizes")

need(AT == len(DATA), "extra lines at the end")
