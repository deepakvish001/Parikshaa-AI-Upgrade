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
steps, room, entries = 0, 0, 0
for _ in range(t):
    m = ints(1, 1, 20000)[0]
    steps += m
    sizes = []
    for at in range(m):
        w = line().split()
        need(len(w) >= 2, "a step has a name and numbers")
        if w[0] == "given":
            n = int(w[1])
            need(1 <= n <= 5000 and len(w) == n + 2, "a given array has the wrong length")
            need(all(abs(float(v)) <= 100 for v in w[2:]), "an entry is out of range")
            entries += n
        elif w[0] in ("add", "sub", "mul"):
            need(len(w) == 3 and all(0 <= int(v) < at for v in w[1:]), "a step uses two earlier steps")
            a, b = sizes[int(w[1])], sizes[int(w[2])]
            need(a == b or min(a, b) == 1, "the lengths do not fit")
            n = max(a, b)
        else:
            need(w[0] in ("relu", "tanh", "scale", "sum"), "unknown step")
            need(len(w) == (3 if w[0] == "scale" else 2) and 0 <= int(w[1]) < at, "a step uses an earlier step")
            need(w[0] != "scale" or abs(float(w[2])) <= 10, "c is out of range")
            n = 1 if w[0] == "sum" else sizes[int(w[1])]
        sizes.append(n)
        room += n
    need(sizes[-1] == 1, "the last step has length 1")
need(steps <= 20000 and room <= 2000000 and entries <= 60000, "the input is too large")

need(AT == len(DATA), "extra lines at the end")
