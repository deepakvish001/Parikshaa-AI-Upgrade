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
for _ in range(t):
    n = ints(1, 1, 200)[0]
    val, size = [], []
    for k in range(n):
        row = line().split()
        need(len(row) == (2 if row[0] == "leaf" else 3), "a tape line has the wrong number of parts")
        need(row[0] in ("leaf", "add", "mul", "addn", "muln"), "an unknown operation")
        if row[0] == "leaf":
            v = float(row[1])
            need(abs(v) <= 100, "a typed number is at most 100 in size")
            val.append(v)
            size.append(len("%g" % v))
            continue
        i = int(row[1])
        need(0 <= i < k, "an operation uses an earlier line")
        if row[0].endswith("n"):
            b = float(row[2])
            need(abs(b) <= 100, "a typed number is at most 100 in size")
            long = len("%g" % b)
        else:
            j = int(row[2])
            need(0 <= j < k, "an operation uses an earlier line")
            b, long = val[j], size[j]
        val.append(val[i] + b if row[0].startswith("add") else val[i] * b)
        size.append(size[i] + long + 5)
        need(abs(val[-1]) <= 1e6 and size[-1] <= 5000, "a value or a text is too large")

need(AT == len(DATA), "extra lines at the end")
