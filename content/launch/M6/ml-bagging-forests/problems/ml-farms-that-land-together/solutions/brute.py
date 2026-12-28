import sys


def main():
    lines = iter(sys.stdin.read().split("\n"))
    for _ in range(int(next(lines))):
        n, b, d = map(int, next(lines).split())
        leaves = [next(lines).split() for _ in range(n)]
        rows = [next(lines).split() for _ in range(n)]
        for j in range(d):
            known = [(k, float(rows[k][j])) for k in range(n) if rows[k][j] != "nan"]
            out = []
            for i in range(n):
                if rows[i][j] != "nan":
                    continue
                top = bottom = 0.0
                for k, x in known:
                    p = sum(1 for a, c in zip(leaves[i], leaves[k]) if int(a) == int(c)) / b
                    top += p * x
                    bottom += p
                if bottom > 0:
                    out.append(top / bottom)
                elif known:
                    out.append(sum(x for _, x in known) / len(known))
                else:
                    out.append(0.0)
            print(" ".join("%.8f" % v for v in out) if out else "none")


main()
