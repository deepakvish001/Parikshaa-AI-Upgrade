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
total = asked = 0
for _ in range(t):
    C, H, W, M, kh, kw, pad, q = ints(8, 0, 5000)
    need(1 <= C <= 4 and 1 <= M <= 8 and 1 <= H <= 300 and 1 <= W <= 300, "the shapes are in their limits")
    need(1 <= kh <= 300 and 1 <= kw <= 300 and pad <= 150 and q >= 1, "the stencil is in its limits")
    need(kh <= H + 2 * pad and kw <= W + 2 * pad, "the stencil fits into the padded photo")
    ints(C * H * W, -50, 50)
    ints(M * C * kh * kw, -20, 20)
    total += C * H * W + M * C * kh * kw
    asked += q
    for _ in range(q):
        m, r, s = ints(3, 0, 600)
        need(m < M and r <= H + 2 * pad - kh and s <= W + 2 * pad - kw, "the asked place is inside the output")
need(total <= 280000 and asked <= 5000, "at most 280000 numbers and 5000 asked places")

need(AT == len(DATA), "extra lines at the end")
