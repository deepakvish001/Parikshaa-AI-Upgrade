import sys


def main():
    data = sys.stdin.read().split()
    t, p, most = data[0], data[1], int(data[2])
    n, m = len(t), len(p)
    total = 0
    for a in range(n):
        for g in range(1, most + 1):
            b = a + m + g
            if b > n:
                break
            piece = t[a:b]
            for k in range(1, m):
                if piece.startswith(p[:k]) and piece.endswith(p[k:]):
                    total += 1
                    break
    print(total)


main()
