import sys


def main():
    data = sys.stdin.read().split()
    left = [int(x) for x in data[1:]]
    n = len(left)
    done = [0] * n
    call, turn, open_count = 0, 0, n
    while open_count:
        order = range(n) if turn % 2 == 0 else range(n - 1, -1, -1)
        for i in order:
            if left[i]:
                call += 1
                left[i] -= 1
                if not left[i]:
                    done[i] = call
                    open_count -= 1
        turn += 1
    print(*done)


main()
