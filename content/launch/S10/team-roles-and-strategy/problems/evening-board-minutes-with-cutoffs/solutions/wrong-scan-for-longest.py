import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    d = data[1:n + 1]
    c = data[n + 1:]
    left = list(range(n))
    clock = sum(d)
    total = 0
    for _ in range(n):
        pick = -1
        for k in range(len(left)):
            i = left[k]
            if c[i] >= clock and (pick < 0 or d[i] > d[left[pick]]):
                pick = k
        if pick < 0:
            print(-1)
            return
        total += clock
        clock -= d[left[pick]]
        left[pick] = left[-1]
        left.pop()
    print(total)


main()
