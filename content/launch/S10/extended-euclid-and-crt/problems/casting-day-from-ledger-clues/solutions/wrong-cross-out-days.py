import sys


def main():
    data = sys.stdin.read().split()
    N, n = int(data[0]), int(data[1])
    clues = [(int(data[2 * k]), int(data[2 * k + 1])) for k in range(1, n + 1)]
    count = [0] * (n + 1)
    last = [0] * (n + 1)
    for day in range(1, N + 1):
        passed = 0
        while passed < n and day % clues[passed][0] == clues[passed][1]:
            passed += 1
        for k in range(1, passed + 1):
            count[k] += 1
            last[k] = day
    for k in range(1, n + 1):
        if count[k] == 0:
            print(-1, k)
            return
    if count[n] == 1:
        print(next(k for k in range(1, n + 1) if count[k] == 1), last[n])
    else:
        print(0, count[n])


main()
