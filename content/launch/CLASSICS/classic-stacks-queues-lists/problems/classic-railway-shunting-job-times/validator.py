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


n, m = ints(2, 0, 10**5)
need(1 <= n <= 10**4 and 2 <= m <= 5 * 10**4, "sizes")
stack = []
last_s = last_e = prev = -1
for _ in range(m):
    parts = line().split()
    need(len(parts) == 3 and parts[1] in ("start", "end"), "line")
    job, t = int(parts[0]), int(parts[2])
    need(0 <= job < n and 0 <= t <= 10**9 and t >= prev, "range or order")
    prev = t
    if parts[1] == "start":
        need(t > last_s and t > last_e, "start time")
        last_s = t
        stack.append(job)
    else:
        need(t > last_e, "end time")
        last_e = t
        need(stack and stack.pop() == job, "nesting")
need(not stack, "unfinished")

need(AT == len(DATA), "extra lines at the end")
