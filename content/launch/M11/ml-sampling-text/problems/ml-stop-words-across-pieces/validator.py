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


good = set("abcdefghijklmnopqrstuvwxyz0123456789_.")
t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    a, b = ints(2, 1, 20000)
    need(b <= 5, "at most 5 stop words")
    for size in (a, b):
        row = line().split(" ")
        need(len(row) == size and all(1 <= len(w) <= 20 and set(w) <= good for w in row), "words of 1 to 20 letters")
        if size is a:
            total += sum(len(w) for w in row)
need(total <= 20000, "at most 20000 letters in all pieces")

need(AT == len(DATA), "extra lines at the end")
