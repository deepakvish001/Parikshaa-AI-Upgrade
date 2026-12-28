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


import math

t = ints(1, 1, 60)[0]
numbers = values = 0


def floats(count):
    row = [float(x) for x in line().split()]
    need(len(row) == count and all(-1000 <= x <= 1000 for x in row), "numbers from -1000 to 1000, as many as told")
    return row


for _ in range(t):
    m, n = ints(2, 1, 200)
    need(m <= 6, "m is at most 6")
    sizes = ints(m + 1, 1, 128)
    acts = line().split()
    need(len(acts) == m and all(a in ("linear", "relu", "tanh", "sigmoid") for a in acts), "m activation names")
    flags = ints(m, 0, 1)
    length = sum(sizes[k + 1] * (sizes[k] + flags[k]) for k in range(m))
    flat = floats(length)
    numbers += length
    values += n * sizes[0]
    need(numbers <= 40000 and values <= 20000, "at most 40000 numbers of flat and 20000 of X")
    rows = [floats(sizes[0]) for _ in range(n)]
    at = 0
    for k in range(m):
        d, u = sizes[k], sizes[k + 1]
        units = [flat[at + j * d:at + j * d + d] for j in range(u)]
        at += d * u
        bias = flat[at:at + u] if flags[k] else [0.0] * u
        at += u * flags[k]
        after = []
        for a in rows:
            z = [sum(map(float.__mul__, w, a)) + b for w, b in zip(units, bias)]
            need(all(-1e6 <= v <= 1e6 for v in z), "every z is from -1000000 to 1000000")
            if acts[k] == "relu":
                z = [max(0.0, v) for v in z]
            elif acts[k] == "tanh":
                z = [math.tanh(v) for v in z]
            elif acts[k] == "sigmoid":
                z = [1 / (1 + math.exp(-max(-700.0, v))) for v in z]
            after.append(z)
        rows = after

need(AT == len(DATA), "extra lines at the end")
