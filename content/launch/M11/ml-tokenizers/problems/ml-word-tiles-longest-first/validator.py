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
plain = set("abcdefghijklmnopqrstuvwxyz0123456789")
for _ in range(t):
    v, m, limit = ints(3, 1, 20000)
    need(v <= 5000 and limit <= 5000, "v and limit are at most 5000")
    stamps = line().split()
    need(len(stamps) == v and len(set(stamps)) == v, "v different stamps")
    for s in stamps:
        s = s[2:] if s.startswith("##") else s
        need(1 <= len(s) <= 20 and set(s) <= plain, "a stamp has 1 to 20 letters")
    words = line().split()
    need(len(words) == m, "m words")
    need(all(1 <= len(w) <= 5000 and set(w) <= plain for w in words), "a word has 1 to 5000 letters")
    total += sum(map(len, words))
need(total <= 100000, "the words have at most 100000 letters")

need(AT == len(DATA), "extra lines at the end")
