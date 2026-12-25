import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, pile = data[0], data[1:]
    need, passes, looks = 1, 0, 0
    order = list(range(n))
    while need <= n:
        passes += 1
        for i in order:
            looks += 1
            if pile[i] == need:
                need += 1
                if need > n:
                    break
        order.reverse()
    print(passes, looks)


main()
