import sys


def main():
    data = sys.stdin.read().split()
    classes, H, W, n, m = map(int, data[:5])

    def patch(photo):
        best = None
        for top in range(H - 4):
            for left in range(W - 2):
                cut = [int(photo[r * W + c]) for r in range(top, top + 5) for c in range(left, left + 3)]
                if best is None or sum(cut) > sum(best):
                    best = cut
        return best

    total = [[0] * 15 for _ in range(classes)]
    seen = [0] * classes
    for i in range(n):
        d = int(data[5 + 2 * i])
        seen[d] += 1
        for j, v in enumerate(patch(data[6 + 2 * i])):
            total[d][j] += v
    for photo in data[5 + 2 * n:]:
        cut = patch(photo)
        off = [sum((v - t / seen[d]) ** 2 for v, t in zip(cut, total[d])) for d in range(classes)]
        print(off.index(min(off)))


main()
