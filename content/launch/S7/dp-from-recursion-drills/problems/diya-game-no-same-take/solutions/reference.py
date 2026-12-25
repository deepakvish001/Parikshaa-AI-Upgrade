import sys


def first_move(n, moves):
    count = [0] * (n + 1)
    one = [0] * (n + 1)
    for x in range(1, n + 1):
        for m in moves:
            if m > x:
                break
            y = x - m
            if count[y] == 0 or (count[y] == 1 and one[y] == m):
                count[x] += 1
                if count[x] == 2:
                    break
                one[x] = m
        best = one[x]  # viz: diyas
    return one[n]


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(first_move(data[0], data[2:]))


main()
