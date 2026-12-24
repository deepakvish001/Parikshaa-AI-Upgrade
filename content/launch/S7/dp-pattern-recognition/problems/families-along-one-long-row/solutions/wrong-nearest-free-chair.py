import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    family = data[2:2 + m]
    want = data[2 + m:2 + 2 * m]
    last, total = -1, 0
    for i in range(m):
        if i and family[i] == family[i - 1]:
            chair = last + 1
        else:
            chair = max(want[i], 1 if i == 0 else last + 2)
        if chair > n:
            print(-1)
            return
        total += abs(chair - want[i])
        last = chair
    print(total)


main()
