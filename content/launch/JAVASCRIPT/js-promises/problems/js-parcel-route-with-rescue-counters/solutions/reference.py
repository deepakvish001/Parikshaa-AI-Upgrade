import sys


def main():
    rows = iter(sys.stdin.read().split("\n"))
    out = []
    for _ in range(int(next(rows))):
        state, v, k = next(rows).split()
        good, v = state == "ok", int(v)
        ran = []
        for i in range(1, int(k) + 1):
            p = next(rows).split()
            if p[0] == "W":
                if not good:
                    continue
                op, x = p[1], int(p[2])
            elif p[0] == "R":
                if good:
                    continue
                op, x = p[1], int(p[2])
            else:
                op, x = (p[1], int(p[2])) if good else (p[3], int(p[4]))
            ran.append(str(i))
            if good:
                if op in ("add", "later"):
                    v += x
                elif op == "limit":
                    if v > x:
                        good, v = False, v - x
                else:
                    good, v = False, x
            else:
                good = op in ("give", "later")
                v += x
        out.append(f"{'ok' if good else 'bad'} {v} : {' '.join(ran) or '-'}")
    print("\n".join(out))


main()
