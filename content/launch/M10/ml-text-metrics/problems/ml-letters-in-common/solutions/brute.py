import sys


def score(truth, attempt, top, beta):
    a = [ch for ch in truth if ch != " "]
    b = [ch for ch in attempt if ch != " "]
    ps, rs = [], []
    for n in range(1, top + 1):
        left = [a[i:i + n] for i in range(len(a) - n + 1)]
        mine = [b[i:i + n] for i in range(len(b) - n + 1)]
        if not left or not mine:
            continue
        size, common = len(left), 0
        for piece in mine:
            if piece in left:
                left.remove(piece)
                common += 1
        ps.append(common / len(mine))
        rs.append(common / size)
    if sum(ps) == 0:
        return 0.0
    p, r = sum(ps) / len(ps), sum(rs) / len(rs)
    return (1 + beta * beta) * p * r / (beta * beta * p + r)


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        k, top, beta = rows[at].split()
        k, top, beta = int(k), int(top), float(beta)
        truth = rows[at + 1]
        tries = ["" if r == "-" else r for r in rows[at + 2:at + 2 + k]]
        at += 2 + k
        print(" ".join("%.6f" % score(truth, x, top, beta) for x in tries))


main()
