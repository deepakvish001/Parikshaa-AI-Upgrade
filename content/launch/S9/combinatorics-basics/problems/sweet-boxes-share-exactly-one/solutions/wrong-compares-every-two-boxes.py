import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    boxes = [set(data[1 + 3 * i : 4 + 3 * i]) for i in range(data[0])]
    total = 0
    for i in range(len(boxes)):
        for j in range(i):
            if len(boxes[i] & boxes[j]) == 1:
                total += 1
    print(total)


main()
