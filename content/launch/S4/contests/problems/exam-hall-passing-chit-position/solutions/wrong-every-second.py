import sys


def main():
    data = sys.stdin.read().split()
    n, seat, t = int(data[0]), int(data[1]), int(data[2])
    dirs = data[3]
    while t > 0 and seat != 0:
        seat += 1 if dirs[seat - 1] == "R" else -1
        if seat > n:
            seat = 0
        t -= 1
    print(seat)


main()
