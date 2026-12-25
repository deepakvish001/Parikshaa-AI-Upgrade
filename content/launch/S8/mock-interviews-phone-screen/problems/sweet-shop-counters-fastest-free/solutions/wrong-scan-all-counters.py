import sys


def main():
    data = sys.stdin.read().split()
    c, n = int(data[0]), int(data[1])
    speed = [int(x) for x in data[2:c + 2]]
    free = [0] * c
    served = [0] * c
    now = last = 0
    for i in range(n):
        arrive, items = int(data[c + 2 + 2 * i]), int(data[c + 3 + 2 * i])
        now = max(now, arrive, min(free))
        best = min((speed[j], j) for j in range(c) if free[j] <= now)[1]
        free[best] = now + items * speed[best]
        served[best] += 1
        last = max(last, free[best])
    print(last, served.index(max(served)) + 1)


main()
