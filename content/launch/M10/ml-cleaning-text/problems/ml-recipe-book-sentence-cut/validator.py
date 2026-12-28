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
for _ in range(t):
    row = line().split(" ")
    need(row[0].isdigit() and str(int(row[0])) == row[0] and int(row[0]) == len(row) - 1 <= 50, "k and then k short forms")
    need(len(set(row[1:])) == len(row) - 1, "the short forms are all different")
    need(all(1 <= len(w) <= 10 and all("a" <= c <= "z" for c in w) for w in row[1:]), "a short form has 1 to 10 letters a-z")
    s = line()
    need(len(s) >= 1, "an empty text")
    total += len(s)
    bare = s.replace("\\u0964", "")
    need(all(c in "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789,;:()-' .?!" for c in bare), "a character that is not allowed")
need(total <= 300000, "the texts are too long")

need(AT == len(DATA), "extra lines at the end")
