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


m, s, q = line().split()
m, s, q = int(m), int(s), int(q)
need(1 <= m <= 20 and 1 <= s <= 6 and 1 <= q <= 100, "m, s or q out of range")
letters = "ABCDEF"[:s]
for k in range(s):
    w = line().strip()
    need(2 <= len(w) <= 4 and all(ch in letters for ch in w), "bad word")
    need(k > 0 or w[0] == "A", "the word of A must begin with A")
for _ in range(s * m):
    row = line().strip()
    need(len(row) == m and set(row) <= {"0", "1"}, "bad path row")
for _ in range(q):
    length, v = line().split()
    need(1 <= int(length) <= 10**18 and 1 <= int(v) <= m, "bad query")

need(AT == len(DATA), "extra lines at the end")
