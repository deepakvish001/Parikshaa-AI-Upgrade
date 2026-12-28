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
    S, C, V, T, d = ints(5, 1, 4000)
    need(S <= 40 and C <= 60 and T <= 3000 and d <= 8, "sizes in range")
    total += V * T
    alphabet = line()
    need(len(alphabet) == C and len(set(alphabet)) == C and not any(c.isspace() for c in alphabet), "C different characters")
    for _ in range(S):
        ints(C, -1, S - 1)
    ints(S, 0, 1)
    words = line().split()
    need(len(words) == V and all(1 <= len(w) <= 8 for w in words), "V words of 1 to 8 characters")
    for _ in range(T):
        ints(d, -1000, 1000)
    for _ in range(V + 1):
        ints(d, -1000, 1000)
need(total <= 12000000, "the sum of V times T is at most 12000000")

need(AT == len(DATA), "extra lines at the end")
