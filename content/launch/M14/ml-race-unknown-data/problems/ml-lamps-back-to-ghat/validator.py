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


t = ints(1, 1, 10)[0]
for _ in range(t):
    seed, kind, k, marked, per, lost = ints(6, 0, 1000000)
    need(kind <= 3 and 2 <= k <= 4 and 1 <= marked <= 3 and 4 <= per <= 250 and lost <= 30, "sizes out of range")
    n = k * per + lost
    need(n <= 800, "at most 800 lamps")
    seen = [0] * k
    for _ in range(n):
        row = line().split()
        need(len(row) == 3, "x, y and the mark")
        need(all(len(v.split(".")[-1]) == 3 and -100 <= float(v) <= 100 for v in row[:2]), "a place with 3 decimals")
        need(row[2] == "-1" or (row[2].isdigit() and int(row[2]) < k), "a mark is -1 or a ghat")
        if row[2] != "-1":
            seen[int(row[2])] += 1
    need(seen == [marked] * k, "every ghat has the same number of marked lamps")

need(AT == len(DATA), "extra lines at the end")
