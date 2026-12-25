import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    boxes = [(int(data[2 * i + 1]), int(data[2 * i + 2])) for i in range(n)]
    total = 0
    for i in range(n):
        a, b = boxes[i]
        for j in range(i + 1, n):
            c, d = boxes[j]
            if a * d + c * b == b * d:
                total += 1
    print(total)


main()
