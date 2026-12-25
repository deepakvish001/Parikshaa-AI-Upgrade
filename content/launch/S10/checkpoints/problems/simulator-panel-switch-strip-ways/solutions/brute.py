import sys


def main():
    data = sys.stdin.read().split()
    n, m, target = int(data[0]), int(data[1]), data[2]
    strips = []
    for i in range(m):
        l, r = int(data[3 + 2 * i]), int(data[4 + 2 * i])
        value = 0
        for j in range(l - 1, r):
            value |= 1 << j
        strips.append(value)
    wanted = 0
    for j in range(n):
        if target[j] == "1":
            wanted |= 1 << j
    ways = 0
    for mask in range(1 << m):
        panel = 0
        for i in range(m):
            if mask >> i & 1:
                panel ^= strips[i]
        if panel == wanted:
            ways += 1
    print(ways % 1000000007)


main()
