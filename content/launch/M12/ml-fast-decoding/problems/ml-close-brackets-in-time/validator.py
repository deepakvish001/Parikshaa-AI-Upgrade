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
mate = {")": "(", "]": "[", "}": "{"}
for _ in range(t):
    T, V = ints(2, 1, 5000)
    need(3 <= V <= 300, "V from 3 to 300")
    total += T * (V + 1)
    start = line()
    need(1 <= len(start) <= 20000 and " " not in start, "start")
    stack = []
    if start != "-":
        need(all(c.isalnum() or c in "()[]{}" for c in start), "characters of start")
        for c in start:
            if c in "([{":
                stack.append(c)
            elif c in mate:
                need(bool(stack) and stack.pop() == mate[c], "start is right so far")
    need(len(stack) <= T, "start can be closed in T steps")
    vocab = line().split(" ")
    need(len(vocab) == V and all(1 <= len(w) <= 12 for w in vocab), "V tokens")
    need(all(c.isalnum() or c in "()[]{}" for w in vocab for c in w), "characters of tokens")
    need(all(c in vocab for c in ")]}"), "the three single closers are there")
    for _ in range(T):
        ints(V + 1, -1000, 1000)
need(total <= 160000, "the sum of T * (V + 1) is at most 160000")

need(AT == len(DATA), "extra lines at the end")
