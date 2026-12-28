import sys
import math


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        N, P, keep, d = [int(x) for x in data[at:at + 4]]
        at += 4

        def table(rows, cols):
            nonlocal at
            got = [[float(x) for x in data[at + r * cols:at + (r + 1) * cols]] for r in range(rows)]
            at += rows * cols
            return got

        noise = table(1, N)[0]
        tiles = table(N, P)
        enc = table(keep, d)
        hole = table(1, d)[0]
        dec = table(d, P)
        full, hidden = [None] * N, [1] * N
        for rank, (_, i) in enumerate(sorted((v, i) for i, v in enumerate(noise))):
            full[i] = enc[rank] if rank < keep else hole
            hidden[i] = 0 if rank < keep else 1
        errors = []
        for i in range(N):
            if not hidden[i]:
                continue
            near = [full[j] for j in (i - 1, i, i + 1) if 0 <= j < N]
            h = [sum(row[k] for row in near) / len(near) for k in range(d)]
            mean = sum(tiles[i]) / P
            var = sum((x - mean) ** 2 for x in tiles[i]) / (P - 1)
            total = 0.0
            for p in range(P):
                guess = sum(h[k] * dec[k][p] for k in range(d))
                total += (guess - (tiles[i][p] - mean) / math.sqrt(var + 1e-6)) ** 2
            errors.append(total / P)
        print(" ".join(map(str, hidden)))
        print("%.6f" % (math.fsum(errors) / len(errors) if errors else 0.0))


main()
