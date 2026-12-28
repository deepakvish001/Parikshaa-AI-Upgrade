import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    at = 1
    for _ in range(data[0]):
        H, W, kh, kw = data[at:at + 4]
        at += 4
        image = [data[at + r * W:at + (r + 1) * W] for r in range(H)]
        at += H * W
        kernel = [data[at + r * kw:at + (r + 1) * kw] for r in range(kh)]
        at += kh * kw
        first, second = [], []
        for r in range(H - kh + 1):
            a, b = [], []
            for c in range(W - kw + 1):
                plain = turned = 0
                for i in range(kh):
                    for j in range(kw):
                        x = image[r + i][c + j]
                        plain += x * kernel[i][j]
                        turned += x * kernel[kh - 1 - i][kw - 1 - j]
                a.append(plain)
                b.append(plain - turned)
            first.append(a)
            second.append(b)
        print(len(first), len(first[0]))
        for row in first + second:
            print(*row)


main()
