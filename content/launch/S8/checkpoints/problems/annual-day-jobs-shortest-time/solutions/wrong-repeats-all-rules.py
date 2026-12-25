import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    t = data[2 : 2 + n]
    rules = [(data[i] - 1, data[i + 1] - 1) for i in range(2 + n, 2 + n + 2 * m, 2)]
    finish = t[:]
    for _ in range(n + 1):
        changed = False
        for a, b in rules:
            if finish[a] + t[b] > finish[b]:
                finish[b] = finish[a] + t[b]
                changed = True
        if not changed:
            print(max(finish))
            return
    print(-1)


main()
