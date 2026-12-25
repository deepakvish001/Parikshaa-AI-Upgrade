import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    meets = []
    for i in range(n):
        meets.append((int(data[2 * i + 1]), int(data[2 * i + 2]), i + 1))
    meets.sort()
    for b in range(n):
        for a in range(b):
            low = max(meets[a][0], meets[b][0])
            high = min(meets[a][1], meets[b][1])
            if low < high:
                print(meets[a][2], meets[b][2])
                return
    print(0, 0)


main()
