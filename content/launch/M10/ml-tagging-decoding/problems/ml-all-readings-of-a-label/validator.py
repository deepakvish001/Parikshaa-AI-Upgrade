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
frames, size, sounds = 0, 0, 0
for _ in range(t):
    head = [int(x) for x in line().split()]
    need(len(head) >= 3, "T K L and the label")
    T, K, L = head[:3]
    need(1 <= T <= 8000 and 2 <= K <= 40 and L >= 0, "T, K and L")
    need(len(head) == 3 + L and all(1 <= x < K for x in head[3:]), "L sounds from 1 to K-1")
    frames += T
    size += T * K
    sounds += L
    for _ in range(T):
        row = line().split()
        need(len(row) == K and all(-50 <= float(x) <= 0 for x in row), "K logs from -50 to 0")
need(frames <= 8000, "the sum of T is at most 8000")
need(size <= 60000, "the sum of T * K is at most 60000")
need(sounds <= 1500, "the sum of L is at most 1500")

need(AT == len(DATA), "extra lines at the end")
