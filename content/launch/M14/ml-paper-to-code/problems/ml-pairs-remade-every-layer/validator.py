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


t = ints(1, 1, 30)[0]


def edges(q):
    return [round(2000 * q[i] + z * 1000 * q[i + 2]) for i in (0, 1) for z in (-1, 1)]


def box(row):
    q = [float(v) for v in row]
    need(0 <= q[0] <= 1 and 0 <= q[1] <= 1 and 0.01 <= q[2] <= 1 and 0.01 <= q[3] <= 1, "a box is out of range")
    return q


for _ in range(t):
    K, S, Q, C = ints(4, 1, 100)
    need(K <= 6 and S <= 4 and C <= 10, "a size is out of range")
    w = [float(v) for v in line().split()]
    need(len(w) == 4 and all(0 <= v <= 10 for v in w[:3]) and sum(w[:3]) > 0 and 0.01 <= w[3] <= 1, "a weight is out of range")
    sets = []
    for _ in range(S):
        M = ints(1, 0, 30)[0]
        need(M <= Q, "at most Q objects")
        rows = []
        for _ in range(M):
            r = line().split()
            need(len(r) == 5 and 0 <= int(r[0]) < C, "a class and four numbers")
            q = box(r[1:])
            rows.append((q, edges(q)))
        sets.append(rows)
    for _ in range(K):
        for rows in sets:
            for _ in range(Q):
                r = line().split()
                need(len(r) == C + 5 and all(-900 <= float(v) <= 900 for v in r[:C + 1]), "C + 1 scores and four numbers")
                q = box(r[C + 1:])
                e = edges(q)
                for q2, e2 in rows:
                    need(all(x != y for x, y in zip(q, q2)), "a box number equals that of a true box")
                    need(not (set(e[:2]) & set(e2[:2]) or set(e[2:]) & set(e2[2:])), "an edge lies on an edge of a true box")

need(AT == len(DATA), "extra lines at the end")
