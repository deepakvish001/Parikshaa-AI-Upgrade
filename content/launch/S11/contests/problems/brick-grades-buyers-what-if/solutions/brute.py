import sys
from collections import deque


def flow(k, stock, buyers):
    n = len(buyers)
    size = k + n + 2
    cap = [[0] * size for _ in range(size)]
    for g in range(k):
        cap[0][1 + g] = stock[g]
    for i, (mask, need) in enumerate(buyers):
        cap[1 + k + i][size - 1] = need
        for g in range(k):
            if mask >> g & 1:
                cap[1 + g][1 + k + i] = 10 ** 18
    total = 0
    while True:
        came = [-1] * size
        came[0] = 0
        line = deque([0])
        while line:
            a = line.popleft()
            for b in range(size):
                if cap[a][b] > 0 and came[b] < 0:
                    came[b] = a
                    line.append(b)
        if came[size - 1] < 0:
            return total
        push, b = 10 ** 18, size - 1
        while b:
            push = min(push, cap[came[b]][b])
            b = came[b]
        b = size - 1
        while b:
            cap[came[b]][b] -= push
            cap[b][came[b]] += push
            b = came[b]
        total += push


def main():
    data = list(map(int, sys.stdin.read().split()))
    k, n, q = data[:3]
    stock = data[3:3 + k]
    at = 3 + k
    buyers = [(data[at + 2 * i], data[at + 2 * i + 1]) for i in range(n)]
    at += 2 * n
    for j in range(q):
        g, v = data[at + 2 * j], data[at + 2 * j + 1]
        changed = stock[:]
        changed[g] = v
        print(flow(k, changed, buyers))


main()
