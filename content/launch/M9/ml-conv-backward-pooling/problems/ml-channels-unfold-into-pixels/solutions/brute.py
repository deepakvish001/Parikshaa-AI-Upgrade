import sys


def main():
    rows = iter(sys.stdin.read().split("\n"))
    for _ in range(int(next(rows))):
        head = next(rows).split()
        N, C, H, W, rh, rw = map(int, head[1:])
        K = C * rh * rw
        if head[0] == "up":
            x = [next(rows).split() for _ in range(N * K * H)]
            print(N, C, H * rh, W * rw)
            for n in range(N):
                for c in range(C):
                    for row in range(H * rh):
                        h, i = divmod(row, rh)
                        line = []
                        for col in range(W * rw):
                            w, j = divmod(col, rw)
                            line.append(x[(n * K + c * rh * rw + i * rw + j) * H + h][w])
                        print(" ".join(line))
        else:
            y = [next(rows).split() for _ in range(N * C * H * rh)]
            print(N, K, H, W)
            for n in range(N):
                for channel in range(K):
                    c, rest = divmod(channel, rh * rw)
                    i, j = divmod(rest, rw)
                    for h in range(H):
                        line = y[(n * C + c) * H * rh + h * rh + i]
                        print(" ".join(line[w * rw + j] for w in range(W)))


main()
