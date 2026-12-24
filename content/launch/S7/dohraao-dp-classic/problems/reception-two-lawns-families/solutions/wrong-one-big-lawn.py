import sys


def seat_guests(A, B, s):
    reach = {0: 0}
    for x in s:
        for t, c in list(reach.items()):
            if t + x <= A + B and c + 1 < reach.get(t + x, 10**9):
                reach[t + x] = c + 1
    top = max(reach)
    return top, reach[top]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, A, B = data[:3]
    print(*seat_guests(A, B, data[3:]))


main()
