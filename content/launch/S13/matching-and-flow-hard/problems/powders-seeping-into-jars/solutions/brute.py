import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m = data[:2]
    a, t = data[2:2 + 2 * n:2], data[3:2 + 2 * n:2]
    b, s = data[2 + 2 * n::2], data[3 + 2 * n::2]
    if sum(a) < sum(b):
        print(-1)
        return
    k = 0
    while True:
        k += 1
        size = n + m + 2
        room = [[0] * size for _ in range(size)]
        for j in range(m):
            room[0][1 + j] = b[j]
            for i in range(n):
                room[1 + j][1 + m + i] = k * t[i] * s[j]
        for i in range(n):
            room[1 + m + i][size - 1] = a[i]
        flow = 0
        while True:
            came = [-1] * size
            came[0] = 0
            queue = [0]
            for x in queue:
                for y in range(size):
                    if room[x][y] > 0 and came[y] < 0:
                        came[y] = x
                        queue.append(y)
            if came[-1] < 0:
                break
            y, push = size - 1, 10 ** 18
            while y:
                push = min(push, room[came[y]][y])
                y = came[y]
            y = size - 1
            while y:
                room[came[y]][y] -= push
                room[y][came[y]] += push
                y = came[y]
            flow += push
        if flow == sum(b):
            print(k)
            return


main()
