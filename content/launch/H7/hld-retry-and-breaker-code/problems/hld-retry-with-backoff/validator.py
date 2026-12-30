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


q = ints(1, 3, 1002)[0]
s = ints(3, 1, 60000)
need(s[0] <= 1000 and s[0] <= s[1] and s[2] <= 12, "base, cap or limit out of range")
numbers = ints(None, 0, 100)
need(1 <= len(numbers) <= 50, "1 to 50 jitter numbers")
names = set()
for _ in range(q - 2):
    w = line().split(" ")
    need(2 <= len(w) <= 21 and w[0].isalnum() and w[0] not in names, "a new name and 1 to 20 calls")
    names.add(w[0])
    for p in w[1:]:
        t = p.split(":")
        need(len(t) == 2 and t[0] in ("ok", "busy", "lost", "wrong", "barred"), "a status and a time")
        need(t[1].isdigit() and int(t[1]) <= 10000, "a time from 0 to 10000")

need(AT == len(DATA), "extra lines at the end")
