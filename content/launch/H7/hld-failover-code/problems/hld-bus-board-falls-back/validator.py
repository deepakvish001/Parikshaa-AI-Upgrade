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


q = ints(1, 3, 3002)[0]
s = ints(3, 0, 10000)
need(s[0] < s[1] and 1 <= s[2] <= 1000, "fresh below stale, pause 1 to 1000")
words = [w.split("=") for w in line().split(" ")]
need(all(len(w) == 2 and w[0].isalnum() and w[1].isdigit() and int(w[1]) <= 99 for w in words), "stop=minutes words")
names = [w[0] for w in words]
need(1 <= len(names) <= 20 and len(set(names)) == len(names), "1 to 20 different stops")
last = 0
for _ in range(q - 2):
    w = line().split(" ")
    need(len(w) == 3 and w[0].isdigit() and last <= int(w[0]) <= 10**6, "a time that does not go back")
    last = int(w[0])
    need(w[1] in names, "an unknown stop")
    need(w[2] == "x" or (w[2].isdigit() and int(w[2]) <= 99), "minutes or x")

need(AT == len(DATA), "extra lines at the end")
