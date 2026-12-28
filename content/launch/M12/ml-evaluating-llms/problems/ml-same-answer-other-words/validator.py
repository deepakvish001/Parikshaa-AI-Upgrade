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


t = ints(1, 1, 2000)[0]
size = 0
for _ in range(t):
    r = ints(1, 1, 6)[0]
    for i in range(r + 2):
        row = line()
        need(row[:1] == ":", "a text line starts with :")
        need(len(row) <= 401 and all(32 <= ord(c) < 127 for c in row), "at most 400 plain characters")
        if i == 0:
            need(all(("a" <= c <= "z") or ("0" <= c <= "9") or c == " " for c in row[1:]), "fillers are small-letter words")
        size += len(row) + 1
need(size <= 700000, "at most 700000 characters")

need(AT == len(DATA), "extra lines at the end")
