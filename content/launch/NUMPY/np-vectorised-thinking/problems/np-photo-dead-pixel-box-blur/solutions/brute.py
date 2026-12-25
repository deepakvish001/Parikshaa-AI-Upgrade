import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        r, c, k = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        img = []
        for _ in range(r):
            img.append([int(x) for x in data[at:at + c]])
            at += c
        for i in range(r):
            row = []
            for j in range(c):
                seen = []
                for x in range(max(0, i - k), min(r, i + k + 1)):
                    for v in img[x][max(0, j - k):min(c, j + k + 1)]:
                        if v != -1:
                            seen.append(v)
                row.append(sum(seen) // len(seen) if seen else -1)
            print(*row)


main()
