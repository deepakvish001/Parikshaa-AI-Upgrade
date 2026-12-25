import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    if sum(a) <= 0 and any(x != 0 for x in a):
        print(-1)
        return
    moves = 0
    while True:
        for i in range(n):
            if a[i] < 0:
                v = -a[i]
                a[i] = v
                a[i - 1] -= v
                a[(i + 1) % n] -= v
                moves += 1
                break
        else:
            break
    print(moves)


main()
