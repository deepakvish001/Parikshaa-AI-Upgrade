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
total = 0
def good(ws):
    return all(1 <= len(w) <= 12 and all("a" <= c <= "z" for c in w) for w in ws)
for _ in range(t):
    n = ints(1, 1, 60000)[0]
    total += n
    row = line().split(" ")
    need(len(row) == n and good(row), "n words of 1 to 12 letters a-z")
    row = line().split(" ")
    need(row[0].isdigit() and str(int(row[0])) == row[0] and int(row[0]) == len(row) - 1 <= 1000, "k and then k words")
    need(good(row[1:]) and len(set(row[1:])) == len(row) - 1, "the words to keep are different, 1 to 12 letters a-z")
need(total <= 60000, "the sum of n is at most 60000")

need(AT == len(DATA), "extra lines at the end")
