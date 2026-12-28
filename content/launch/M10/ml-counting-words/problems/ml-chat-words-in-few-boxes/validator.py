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
size = 0
for _ in range(t):
    n, b = ints(2, 1, 1000)
    size += n * b
    for _ in range(n):
        row = line().split(" ")
        need(row[0] == str(len(row) - 1), "a chat is its length and its words")
        need(all(1 <= len(w) <= 12 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789" for c in w) for w in row[1:]), "a word has 1 to 12 letters or digits")
        total += len(row) - 1
need(total <= 50000, "all chats hold at most 50000 words")
need(size <= 100000, "the sum of n times B is at most 100000")

need(AT == len(DATA), "extra lines at the end")
