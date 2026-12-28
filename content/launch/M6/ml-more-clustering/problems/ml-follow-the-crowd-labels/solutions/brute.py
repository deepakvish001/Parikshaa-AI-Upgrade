import sys


def market_labels(points, reach, crowd):
    n = len(points)

    def gap(i, j):
        return (points[i][0] - points[j][0]) ** 2 + (points[i][1] - points[j][1]) ** 2

    busy = [i for i in range(n) if sum(gap(i, j) <= reach * reach for j in range(n)) >= crowd]
    head = {i: i for i in busy}
    moved = True
    while moved:
        moved = False
        for i in busy:
            for j in busy:
                if head[j] < head[i] and gap(i, j) <= reach * reach:
                    head[i] = head[j]
                    moved = True
    number = {h: k for k, h in enumerate(sorted(set(head.values())))}
    labels = []
    for i in range(n):
        if i in head:
            labels.append(number[head[i]])
            continue
        near = sorted((gap(i, j), j) for j in busy if gap(i, j) <= reach * reach)
        labels.append(number[head[near[0][1]]] if near else -1)
    return len(number), labels


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, reach, crowd = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        points = [(int(data[at + 2 * i]), int(data[at + 2 * i + 1])) for i in range(n)]
        at += 2 * n
        total, labels = market_labels(points, reach, crowd)
        print(total)
        print(" ".join(map(str, labels)))


main()
