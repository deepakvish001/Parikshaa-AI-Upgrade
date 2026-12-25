import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m = data[:2]
    bend = data[2:2 + n]
    cost = [data[2 + n + i * m:2 + n + (i + 1) * m] for i in range(n)]
    answer = None
    for start in range(m):
        now = {start: cost[0][start]}
        for i in range(1, n):
            now = {y: cost[i][y] + min(v + bend[i - 1] * abs(x - y) for x, v in now.items()) for y in range(m)}
        ring = min(v + bend[n - 1] * abs(x - start) for x, v in now.items())
        if answer is None or ring < answer:
            answer = ring
    print(answer)


main()
