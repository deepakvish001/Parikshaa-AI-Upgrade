import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q, C = data[:3]
    w = data[3:3 + n]
    answer = []
    for i in range(q):
        kind, a, b = data[3 + n + 3 * i:6 + n + 3 * i]
        if kind == 1:
            w[a - 1] = b
            continue
        stop = b if kind == 2 else n
        boxes, room, first = 0, 0, -1
        for j in range(a - 1, stop):
            if w[j] > room:
                boxes += 1
                room = C
                if kind == 3 and boxes == b:
                    first = j + 1
                    break
            room -= w[j]
        answer.append(boxes if kind == 2 else first)
    print(*answer)


main()
