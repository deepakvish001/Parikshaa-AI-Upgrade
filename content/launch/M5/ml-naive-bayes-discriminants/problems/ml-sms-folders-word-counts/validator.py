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


def good(s):
    need(1 <= len(s) <= 400 and s.strip() != "" and all(32 <= ord(ch) <= 126 for ch in s), "a text of 1 to 400 keyboard characters")
    return len(s)


for _ in range(t):
    head = line().split()
    need(len(head) == 4, "n K m alpha")
    n, K, m = [int(x) for x in head[:3]]
    need(1 <= n <= 12000 and 1 <= K <= 20 and 1 <= m <= 6000, "sizes")
    need(0.01 <= float(head[3]) <= 10, "alpha from 0.01 to 10")
    words = False
    for _ in range(n):
        row = line().split(" ", 1)
        need(len(row) == 2 and row[0].isdigit() and int(row[0]) < K, "a folder and a text")
        total += good(row[1])
        words = words or any(ch.isalnum() for ch in row[1])
    need(words, "a training SMS has a word")
    for _ in range(m):
        total += good(line())
need(total <= 800000, "all texts have at most 800000 characters")

need(AT == len(DATA), "extra lines at the end")
