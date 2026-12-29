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


q = ints(1, 2, 3001)[0]
s = ints(2, 0, 10**9)
need(s[0] >= 1 and s[1] <= 100, "limit or rate out of range")
last = 1
def number(text, lo, hi):
    need(text.isdigit() and lo <= int(text) <= hi, "a number is out of range")
    return int(text)
for _ in range(q - 1):
    w = line().split(" ")
    need(all(x.isalnum() for x in w), "a word is empty or has odd signs")
    sizes = {"pay": 6, "refund": 5, "balance": 2, "page": 3, "check": 1}
    need(w[0] in sizes and len(w) == sizes[w[0]], "not a line of the five kinds")
    if w[0] in ("pay", "refund"):
        need(number(w[2], 1, 1000) >= last, "the day goes back")
        last = int(w[2])
        number(w[-1], 1, 10**6)
    if w[0] == "pay":
        need(w[3] != w[4] and "market" not in w[3:5] and w[4] != "bank", "a wrong giver or taker")
    if w[0] == "page":
        number(w[2], 1, 1000)

need(AT == len(DATA), "extra lines at the end")
