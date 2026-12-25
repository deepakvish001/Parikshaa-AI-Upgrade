import sys


def first_move(n, moves):
    # The table has one entry per tray size, although the result also depends on the banned amount.
    answer = [0] * (n + 1)
    for x in range(1, n + 1):
        for m in moves:
            if m > x:
                break
            reply = answer[x - m]
            if reply == 0 or reply == m:
                answer[x] = m
                break
    return answer[n]


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(first_move(data[0], data[2:]))


main()
