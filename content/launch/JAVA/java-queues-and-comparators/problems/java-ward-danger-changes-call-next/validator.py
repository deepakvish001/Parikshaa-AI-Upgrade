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


q = ints(1, 1)[0]
need(q <= 50000, "q is too large")
score = {}
seq = {}
import heapq
heap = []
n = 0
for _ in range(q):
    part = line().split()
    if part == ["call"]:
        while heap:
            s, a, x = heapq.heappop(heap)
            if x in score and score[x] == -s and seq[x] == a:
                del score[x]
                break
        continue
    need(len(part) in (2, 3), "bad command")
    x = int(part[1])
    need(1 <= x <= 1000000, "bad id")
    if part[0] == "leave":
        need(len(part) == 2, "bad leave")
        score.pop(x, None)
        continue
    need(len(part) == 3 and part[0] in ("arrive", "change"), "bad command")
    v = int(part[2])
    need(-1000000000 <= v <= 1000000000, "bad value")
    if part[0] == "arrive":
        need(x not in score, "arrive for a waiting id")
        n += 1
        score[x] = v
        seq[x] = n
    elif x in score:
        score[x] += v
    else:
        continue
    heapq.heappush(heap, (-score[x], seq[x], x))

need(AT == len(DATA), "extra lines at the end")
