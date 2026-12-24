import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, W = data[0], data[1]
    items = list(zip(data[2::2], data[3::2]))
    out = []
    for k in range(n):
        best = [0] * (W + 1)
        for i, (w, f) in enumerate(items):
            if i != k:
                for c in range(W, w - 1, -1):
                    if best[c - w] + f > best[c]:
                        best[c] = best[c - w] + f
        out.append(best[W])
    print(*out)


main()
