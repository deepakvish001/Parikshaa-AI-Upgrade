import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    ropes = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(m)]
    total = [0] * (n + 1)
    for u, v in ropes:
        total[u] += 1
        total[v] += 1
    count = 0
    mine = [0] * (n + 1)
    right = 0
    touched = 0
    for left in range(m):
        while right < m and (right <= left or touched < n):
            for x in ropes[right]:
                if mine[x] == 0:
                    touched += 1
                mine[x] += 1
            right += 1
        if touched == n or n == 1:
            count += m - right + 1
        for x in ropes[left]:
            mine[x] -= 1
            if mine[x] == 0:
                touched -= 1
    print(count)


main()
