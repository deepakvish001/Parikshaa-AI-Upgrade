import sys
import math


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, L, beta = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        losses, pushes = [], []
        for _ in range(n):
            gains = []
            for _ in range(2):
                g = 0.0
                for j in range(L):
                    if data[at + j] == "1":
                        g += float(data[at + L + j]) - float(data[at + 2 * L + j])
                gains.append(g)
                at += 3 * L
            z = beta * (gains[0] - gains[1])
            small = math.exp(-abs(z))
            if z >= 0:
                losses.append(math.log1p(small))
                pushes.append(beta * small / (1 + small))
            else:
                losses.append(math.log1p(small) - z)
                pushes.append(beta / (1 + small))
        print("%.8f" % (sum(losses) / n))
        print(" ".join("%.8f" % p for p in pushes))


main()
