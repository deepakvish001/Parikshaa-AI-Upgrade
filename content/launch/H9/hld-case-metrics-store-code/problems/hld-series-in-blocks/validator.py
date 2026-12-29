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


q = ints(1, 2, 2001)[0]
s = ints(2, 1, 10**4)
need(s[1] <= 100, "too many series allowed")
size = {"add": 4, "shrink": 2, "total": 4, "alarm": 5}
for _ in range(q - 1):
    w = line().split(" ")
    need(w[0] in size and len(w) == size[w[0]], "an unknown call or a wrong number of words")
    text = w[1:] if w[0] == "shrink" else w[2:]
    need(all(x.isdigit() and int(x) <= 10**6 for x in text), "a number is wrong or out of range")
    x = [int(t) for t in text]
    if w[0] == "total":
        need(x[0] <= x[1], "the range ends before it starts")
    if w[0] == "alarm":
        need(1 <= x[1] <= 30 and 60 * x[1] <= x[2], "minutes or now out of range")

need(AT == len(DATA), "extra lines at the end")
