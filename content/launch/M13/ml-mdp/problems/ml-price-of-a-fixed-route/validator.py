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
    row = line().split()
    need(len(row) == 4, "S, A, K and gamma")
    S, A, K, gamma = int(row[0]), int(row[1]), int(row[2]), float(row[3])
    need(1 <= S <= 130 and 1 <= A <= 5 and 1 <= K <= 6 and 0 <= gamma <= 1, "sizes and gamma in range")
    total += S * A * S
    end = ints(S, 0, 1)
    pi, back = [], [[] for _ in range(S)]
    for _ in range(S):
        p = [float(x) for x in line().split()]
        need(len(p) == A and min(p) >= 0 and abs(sum(p) - 1) < 1e-7, "A chances that add up to 1")
        pi.append(p)
    for s in range(S):
        for a in range(A):
            p = [float(x) for x in line().split()]
            need(len(p) == S and min(p) >= 0 and abs(sum(p) - 1) < 1e-7, "S chances that add up to 1")
            if pi[s][a] > 0 and not end[s]:
                for e in range(S):
                    if p[e] > 0:
                        back[e].append(s)
    for _ in range(S * A):
        ints(K, -20, 20)
    if gamma == 1:
        seen = {s for s in range(S) if end[s]}
        stack = list(seen)
        while stack:
            for s in back[stack.pop()]:
                if s not in seen:
                    seen.add(s)
                    stack.append(s)
        need(len(seen) == S, "with gamma 1 an end stop can be reached from every stop")
need(total <= 40000, "the sum of S * A * S is at most 40000")

need(AT == len(DATA), "extra lines at the end")
