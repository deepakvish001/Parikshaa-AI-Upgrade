import sys


def main():
    read = sys.stdin.readline
    for _ in range(int(read())):
        head = read().split()
        n, d, m = int(head[0]), int(head[1]), int(head[2])
        lam, corner = float(head[3]), float(head[4])
        rows = [list(map(float, read().split())) for _ in range(n)]
        for _ in range(m):
            border = list(map(float, read().split()))
            pay, push_b, push = 0.0, 0.0, [0.0] * d
            for row in rows:
                label = row[d]
                score = border[0]
                for j in range(d):
                    score += border[j + 1] * row[j]
                margin = label * score
                if margin > 1:
                    continue
                pay += 1 - margin
                part = corner if margin == 1 else 1.0
                push_b += part * label
                for j in range(d):
                    push[j] += part * label * row[j]
            square = sum(v * v for v in border[1:])
            out = [lam * square / 2 + pay / n, -push_b / n]
            out += [lam * border[j + 1] - push[j] / n for j in range(d)]
            print(" ".join("%.9f" % (v + 0.0) for v in out))


main()
