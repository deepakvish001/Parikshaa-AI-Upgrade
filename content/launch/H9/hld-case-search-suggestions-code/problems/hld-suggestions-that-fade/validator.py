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


q = ints(1, 3, 2001)[0]
k, keep, period, m = ints(4, 1, 100000)
need(k <= keep <= 20 and m <= 150 and m + 1 < q, "k, keep or m out of range")


def word(s):
    need(1 <= len(s) <= 20 and all(c in "abcdefghijklmnopqrstuvwxyz-" for c in s), "a word of 1 to 20 letters")


seen, phrases = set(), set()
for _ in range(m):
    w = line().split(" ")
    need(1 <= len(w) <= 4, "1 to 4 spellings")
    phrases.add(w[0])
    for s in w:
        word(s)
        need(s not in seen, "a spelling is used twice")
        seen.add(s)
last = builds = 0
for _ in range(q - 1 - m):
    w = line().split(" ")
    if w[0] in ("search", "build"):
        need(len(w) == (3 if w[0] == "search" else 2) and w[1].isdigit() and last <= int(w[1]) <= 10**6, "the time goes back or is too large")
        last = int(w[1])
        if w[0] == "search":
            need(w[2] in seen, "a spelling of no phrase")
        else:
            builds += 1
    else:
        need(len(w) == 2 and w[0] in ("block", "unblock", "ask"), "a command and a word")
        word(w[1])
        need(w[0] == "ask" or w[1] in phrases, "no such phrase")
need(builds <= 60, "more than 60 builds")

need(AT == len(DATA), "extra lines at the end")
