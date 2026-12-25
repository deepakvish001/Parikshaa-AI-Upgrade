import sys


def main():
    data = sys.stdin.read().split()
    n, k, path = int(data[0]), int(data[1]), data[2]
    win = [False] * (n + 1)
    best = 0
    for x in range(1, n + 1):
        if path[x] == "#":
            continue
        for d in range(1, min(k, x) + 1):
            if path[x - d] == "." and not win[x - d]:
                win[x] = True
                if x == n:
                    best = d
                break
    print(best)


main()
