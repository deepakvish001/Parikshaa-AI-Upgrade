import sys
import math


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k, how = int(data[at]), int(data[at + 1]), data[at + 2]
        at += 3
        S = [[float(v) for v in data[at + r * k:at + (r + 1) * k]] for r in range(n)]
        at += n * k
        y = [int(v) for v in data[at:at + n]]
        at += n
        part = 1.0 / n if how == "mean" else 1.0
        loss, rows = 0.0, []
        for s, right in zip(S, y):
            row = []
            for c in range(k):
                upside = 0.0
                for other in s:
                    gap = other - s[c]
                    upside = math.inf if gap > 700 else upside + math.exp(gap)
                share = 1.0 / upside
                row.append(part * (share - 1.0 if c == right else share))
            top = max(s)
            loss += part * (top - s[right] + math.log(sum(math.exp(v - top) for v in s)))
            rows.append(row)
        print("%.6f" % (loss + 0.0))
        for row in rows:
            print(" ".join("%.6f" % (v + 0.0) for v in row))


main()
