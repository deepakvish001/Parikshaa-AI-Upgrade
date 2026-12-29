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


q = ints(1, 1, 1000)[0]
plans, asked = set(), 0
def word(x):
    need(0 < len(x) <= 12 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789_-" for c in x), "a name")
def number(x, lo, hi):
    need(x.isdigit() and lo <= int(x) <= hi, "a number out of range")
for i in range(q):
    name, *a = line().split(" ")
    need(i > 0 or name == "runner", "the first command is a runner")
    if name == "plan":
        need(len(a) >= 2 and a[1] in ("fixed", "doubling", "zigzag") and len(a) == (3 if a[1] == "zigzag" else 4), "a plan")
        word(a[0])
        plans.add(a[0])
        if a[1] == "zigzag":
            number(a[2], 1, 10)
        else:
            number(a[2], 0, 10)
            number(a[3], 0 if a[1] == "fixed" else 1, 20 if a[1] == "fixed" else 5)
    elif name in ("job", "chain"):
        need(len(a) == 4 and a[2] in plans, "a job with a plan that is there")
        word(a[0]); number(a[1], 1, 9)
        number(a[3], 0, 10) if name == "job" else word(a[3])
    elif name in ("pause", "resume", "state"):
        need(len(a) == 1, "an id")
        word(a[0])
    else:
        need(name in ("runner", "tick", "ready", "pauseall", "resumeall") and not a, "a command")
    asked += name not in ("runner", "plan")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
