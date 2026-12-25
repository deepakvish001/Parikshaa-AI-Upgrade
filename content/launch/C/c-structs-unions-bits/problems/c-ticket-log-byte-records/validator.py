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


(k,) = ints(1, 1)
need(k <= 30000, "k is too large")
s = line().strip()
need(len(s) == 24 * k and all(c in "0123456789abcdef" for c in s), "bad log")
fare = []
for n in range(k):
    b = bytes.fromhex(s[24 * n:24 * n + 24])
    need(65 <= b[0] <= 90 and 65 <= b[7] <= 90, "cls and quota are capital letters")
    fare.append(int.from_bytes(b[8:], "big", signed=True))
    need(abs(fare[-1]) <= 1000000000, "fare out of range")
(q,) = ints(1, 1)
need(q <= 200, "q is too large")
for _ in range(q):
    i, d = ints(2, -1000000)
    need(1 <= i <= k and abs(d) <= 1000000, "bad change")
    fare[i - 1] += d
    need(abs(fare[i - 1]) <= 1000000000, "fare out of range after change")

need(AT == len(DATA), "extra lines at the end")
