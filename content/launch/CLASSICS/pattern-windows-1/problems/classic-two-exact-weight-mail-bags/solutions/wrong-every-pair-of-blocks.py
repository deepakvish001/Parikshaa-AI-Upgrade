import sys


def main():
    data = sys.stdin.read().split()
    n, t = int(data[0]), int(data[1])
    w = [int(x) for x in data[2:]]
    blocks = []
    for start in range(n):
        total = 0
        end = start
        while end < n and total < t:
            total += w[end]
            end += 1
        if total == t:
            blocks.append((start, end - 1))
    best = -1
    for i in range(len(blocks)):
        for j in range(i + 1, len(blocks)):
            if blocks[j][0] > blocks[i][1]:
                size = blocks[i][1] - blocks[i][0] + blocks[j][1] - blocks[j][0] + 2
                if best < 0 or size < best:
                    best = size
    print(best)


main()
