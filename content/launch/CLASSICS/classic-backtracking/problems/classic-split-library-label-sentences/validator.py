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


s = line()
need(1 <= len(s) <= 60 and all("a" <= c <= "z" for c in s), "bad label")
w = ints(1, 1, 1000)[0]
seen = set()
for _ in range(w):
    x = line()
    need(1 <= len(x) <= 10 and all("a" <= c <= "z" for c in x), "bad word")
    need(x not in seen, "words must be different")
    seen.add(x)
f = [0] * (len(s) + 1)
f[len(s)] = 1
for i in range(len(s) - 1, -1, -1):
    f[i] = sum(f[i + len(x)] for x in seen if s.startswith(x, i))
need(f[0] <= 4000, "too many sentences")

need(AT == len(DATA), "extra lines at the end")
