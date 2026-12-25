import sys


def main():
    data = sys.stdin.read().split()
    W, H, n = int(data[0]), int(data[1]), int(data[2])
    pts = [(int(data[3 + 2 * i]), int(data[4 + 2 * i])) for i in range(n)]
    for s in range(min(W, H), 0, -1):
        for a in range(W - s + 1):
            for b in range(H - s + 1):
                if not any(a < x < a + s and b < y < b + s for x, y in pts):
                    print(s)
                    return


main()
