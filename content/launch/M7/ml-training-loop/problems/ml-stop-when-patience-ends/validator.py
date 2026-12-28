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


def sixteenth(word, top):
    v = float(word)
    need(0 <= v <= top and v * 16 == int(v * 16), "a multiple of 0.0625 in range")


t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    head = line().split()
    need(len(head) == 4, "d, epochs, patience and least")
    d, epochs, patience = int(head[0]), int(head[1]), int(head[2])
    need(1 <= d <= 8 and 1 <= epochs <= 5000 and 1 <= patience <= 5000, "d, epochs and patience in range")
    sixteenth(head[3], 100)
    total += epochs
    row = line().split()
    need(len(row) == d and all(-100 <= float(v) <= 100 for v in row), "d weights from -100 to 100")
    for _ in range(epochs):
        row = line().split()
        need(len(row) == d + 1 and all(-100 <= float(v) <= 100 for v in row[1:]), "a loss and d moves")
        if row[0] != "nan":
            sixteenth(row[0], 1000)
need(total <= 10000, "the sum of epochs is at most 10000")

need(AT == len(DATA), "extra lines at the end")
