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
answers = work = 0


def listed(low, high, top):
    row = [int(x) for x in line().split()]
    need(len(row) >= 1 and low <= row[0] <= high and len(row) == 1 + row[0], "a length and then that many ids")
    need(all(0 <= x < top for x in row[1:]), "an id in range")
    return row[1:]


for _ in range(t):
    v, m, r, percent = ints(4, 1, 3000)
    need(m <= 14 and r <= 60 and percent <= 100, "sizes")
    answers += r
    work += r * 2 ** m
    ints(v, 0, 1000)
    for _ in range(m):
        row = listed(0, v, v)
        need(len(set(row)) == len(row), "a note lists a word once")
    for _ in range(r):
        listed(1, 40, v)
        row = listed(0, m, m)
        need(len(set(row)) == len(row), "a note is cited once behind a line")
need(answers <= 600 and work <= 1000000, "the sums over all cases")

need(AT == len(DATA), "extra lines at the end")
