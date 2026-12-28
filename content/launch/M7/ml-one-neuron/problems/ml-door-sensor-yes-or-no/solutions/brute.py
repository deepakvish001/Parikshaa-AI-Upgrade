import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    at = 1
    for _ in range(data[0]):
        n, d, b = data[at:at + 3]
        at += 3
        w = data[at:at + d]
        at += d
        out = []
        for _ in range(n):
            z = b
            for j in range(d):
                z += w[j] * data[at + j]
            at += d
            out.append(0 if z < 0 else 1)
        print(" ".join(map(str, out)))
        print(out.count(1))


main()
