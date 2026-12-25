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


s, m = ints(2, 1, 1500)
need(m <= 1000, "too many words")
for i in range(1, s + 1):
    x, y = line().split(" ")
    if x == "0":
        need(len(y) == 1 and "a" <= y <= "z", "a part must be one letter")
    else:
        need(x.isdigit() and y.isdigit() and 1 <= int(x) < i and 1 <= int(y) < i, "a join of earlier parts")
total = 0
for _ in range(m):
    w = line()
    need(w != "" and set(w) <= set("abcdefghijklmnopqrstuvwxyz"), "bad word")
    total += len(w)
need(total <= 1000, "words too long in total")

need(AT == len(DATA), "extra lines at the end")
