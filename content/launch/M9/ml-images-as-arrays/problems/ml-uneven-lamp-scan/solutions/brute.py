import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        H, W, r, c = [int(x) for x in data[at:at + 4]]
        at += 4
        img = [[int(x) for x in data[at + i * W:at + (i + 1) * W]] for i in range(H)]
        at += H * W
        for i in range(H):
            total, signs = 0.0, ""
            for j in range(W):
                got = [img[a][b] for a in range(H) if abs(a - i) <= r for b in range(W) if abs(b - j) <= r]
                total += sum(got) / len(got)
                signs += "#" if (img[i][j] + c) * len(got) < sum(got) else "."
            print("%.6f %s" % (total, signs))


main()
