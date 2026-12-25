import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    bolted = data[2 + n]
    for _ in range(k):
        free = [a[i] for i in range(n) if bolted[i] == "."]
        if not free:
            break
        free = [free[-1]] + free[:-1]
        j = 0
        for i in range(n):
            if bolted[i] == ".":
                a[i] = free[j]
                j += 1
    print(*a)


main()
