import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    near = [[] for _ in range(n + 1)]
    for i in range(m):
        near[int(data[2 + 2 * i])].append(i)
        near[int(data[3 + 2 * i])].append(i)
    busy = [mine for mine in near if len(mine) >= 2]
    for mask in range(2 ** m):
        if all(len({(mask >> i) & 1 for i in mine}) == 2 for mine in busy):
            print("".join("E" if (mask >> i) & 1 else "M" for i in range(m)))
            return
    print(-1)


main()
