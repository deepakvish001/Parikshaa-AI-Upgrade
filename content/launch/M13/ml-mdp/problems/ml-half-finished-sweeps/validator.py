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


t = ints(1, 1, 40)[0]
cube = 0
spent = {"hold": 0, "walk": 0, "urgent": 0}
for _ in range(t):
    head = line().split()
    need(len(head) == 4, "S, A, gamma and q")
    S, A, g, q = int(head[0]), int(head[1]), float(head[2]), int(head[3])
    need(1 <= S <= 250 and 1 <= A <= 5 and 0 <= g <= 0.99 and 1 <= q <= 10, "S, A, gamma or q is out of range")
    cube += S * S * A
    for _ in range(S * A):
        need(sum(ints(S, 0, 100)) == 100, "the percents add up to 100")
    for _ in range(S):
        ints(A, -100, 100)
    ints(S, -1000, 1000)
    for _ in range(q):
        word, k = line().split()
        need(word in spent and int(k) >= 1, "a job is hold, walk or urgent and k")
        spent[word] += int(k) * (S if word == "walk" else 1)
need(cube <= 200000, "the sum of S * S * A is at most 200000")
need(spent["hold"] <= 3000 and spent["walk"] <= 10000 and spent["urgent"] <= 30000, "the jobs are too long")

need(AT == len(DATA), "extra lines at the end")
