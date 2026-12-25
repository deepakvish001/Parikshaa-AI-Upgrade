import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, at = data[0], data[1:]
    goal = list(range(1, n + 1))
    best = sum(abs(at[i] - i - 1) for i in range(n)) // 2
    swaps = []

    def walk(left, cost):
        if at == goal:
            return True
        for i in range(n):
            for j in range(i + 1, n):
                if left and cost + j - i <= best:
                    at[i], at[j] = at[j], at[i]
                    swaps.append((i + 1, j + 1))
                    if walk(left - 1, cost + j - i):
                        return True
                    swaps.pop()
                    at[i], at[j] = at[j], at[i]
        return False

    depth = 0
    while not walk(depth, 0):
        depth += 1
    print(len(swaps))
    for i, j in swaps:
        print(i, j)


main()
