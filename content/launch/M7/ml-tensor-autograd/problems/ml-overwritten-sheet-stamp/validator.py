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
work = 0
for _ in range(t):
    n, m = ints(2, 1, 10000)
    need(m <= 900, "m is at most 900")
    work += n * m
    k = 0
    for r in range(m):
        word, *rest = line().split()
        if word == "leaf":
            need(len(rest) == n and all(-3 <= float(v) <= 3 for v in rest), "n numbers from -3 to 3")
            k += 1
            continue
        need(k > 0, "the first line is a leaf")
        if word == "nudge":
            need(len(rest) == 2 and 0 <= int(rest[0]) < k and -3 <= float(rest[1]) <= 3, "a sheet and a number")
            continue
        need(word in ("add", "mul", "tanh", "exp"), "a known word")
        need(len(rest) == (2 if word in ("add", "mul") else 1) and all(0 <= int(i) < k for i in rest), "sheets made before")
        k += 1
need(work <= 10000000, "n times m is at most 10000000 in all")

need(AT == len(DATA), "extra lines at the end")
